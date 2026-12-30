'use client';
import { useEffect, useRef, useState, useTransition } from 'react';
import type { Currency, Prices, Settings } from '@/domain/catalog';
import type { Contact } from '@/domain/order';
import { cleanSelection, getFeature, makeQuote, toggleFeature, type Selection } from '@/domain/quote';
import { checkCode, sendOrder } from './actions';
import { rememberOrder } from '@/features/track/last-order';
import { clearDraft, loadDraft, saveDraft } from './draft';
import type { AppliedCode, OrderResult } from './types';

const emptyContact: Contact = { name: '', business: '', contact: '', notes: '' };
const lowerName = (id: string) => getFeature(id)!.name.toLowerCase();

type Options = {
  prices: Prices;
  settings: Settings;
  currency: Currency;
  initial: Selection;
  /** True when the address already says what to order. It then wins over a saved draft. */
  fromLink: boolean;
};

/** All state and rules of the order form. The components only draw what this returns. */
export function useOrder({ prices, settings, currency, initial, fromLink }: Options) {
  const [selection, setSelection] = useState(initial);
  const [contact, setContact] = useState(emptyContact);
  const [focus, setFocus] = useState('core');
  const [notice, setNotice] = useState('');
  const [code, setCode] = useState<AppliedCode | null>(null);
  const [codeError, setCodeError] = useState('');
  const [result, setResult] = useState<OrderResult | null>(null);
  const [checking, startChecking] = useTransition();
  const [sending, startSending] = useTransition();
  const draftLoaded = useRef(false);

  // The draft lives in the browser, so it can only be read after the first render.
  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (!fromLink) setSelection(cleanSelection(draft.selection ?? {}));
      setContact((current) => ({ ...current, ...draft.contact }));
    }
    draftLoaded.current = true;
  }, [fromLink]);
  useEffect(() => {
    if (draftLoaded.current) saveDraft({ selection, contact });
  }, [selection, contact]);

  const quote = makeQuote({ selection, currency, prices, settings, percent: code?.percent });

  return {
    selection,
    contact,
    focus,
    notice,
    code,
    codeError,
    result,
    checking,
    sending,
    quote,

    chooseBase(base: string) {
      setSelection(cleanSelection({ ...selection, base }));
      setFocus('core');
      setNotice('');
    },
    setFeature(id: string, on: boolean) {
      const change = toggleFeature(selection, id, on);
      const name = getFeature(id)!.name;
      setSelection(change.selection);
      setFocus(on ? id : 'core');
      if (!change.partner) setNotice('');
      else if (on) setNotice(`${name} needs the ${lowerName(change.partner)}, so we added that too.`);
      else {
        const removed = getFeature(change.partner)!.name;
        setNotice(`${removed} was removed too, because it needs the ${lowerName(id)}.`);
      }
    },
    setPages(pages: number) {
      setSelection(cleanSelection({ ...selection, pages }));
      setFocus('core');
    },
    setRush: (rush: boolean) => setSelection({ ...selection, rush }),
    setContactField: (field: keyof Contact, value: string) => setContact({ ...contact, [field]: value }),

    redeem(raw: string) {
      startChecking(async () => {
        const answer = await checkCode(raw);
        setCode(answer.ok ? { code: answer.code, percent: answer.percent } : null);
        setCodeError(answer.ok ? '' : answer.error);
      });
    },
    removeCode: () => setCode(null),
    clearCodeError: () => setCodeError(''),

    send() {
      startSending(async () => {
        const answer = await sendOrder({
          selection,
          contact,
          code: code?.code ?? '',
          currency,
          seenTotal: quote.total,
        });
        setResult(answer);
        if (answer.ok) {
          clearDraft();
          rememberOrder(answer.ref);
          scrollTo({ top: 0, behavior: 'instant' });
        } else if (answer.field === 'code') {
          setCode(null);
          setCodeError(answer.error);
        } else if (answer.field) {
          document.getElementById(answer.field)?.focus();
        }
      });
    },
  };
}

export type OrderState = ReturnType<typeof useOrder>;
