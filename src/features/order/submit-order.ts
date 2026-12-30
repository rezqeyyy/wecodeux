import 'server-only';
import { randomInt } from 'node:crypto';
import type { Currency } from '@/domain/catalog';
import { isUsable, normalizeCode } from '@/domain/code';
import { money } from '@/domain/money';
import { cleanContact, contactProblem, orderMessage, whatsappLink, type ContactField } from '@/domain/order';
import { cleanSelection, makeQuote } from '@/domain/quote';
import { getPrices, getSettings } from '@/server/repositories/config';
import { findCode } from '@/server/repositories/codes';
import { saveOrder } from '@/server/repositories/orders';
import type { OrderInput, OrderResult } from './types';

const REF_LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I/L, so it can be read out loud
const REF_LENGTH = 8; // the code opens the tracking page, so it has to be hard to guess
const newRef = () =>
  'WX-' + Array.from({ length: REF_LENGTH }, () => REF_LETTERS[randomInt(REF_LETTERS.length)]).join('');

const problem = (error: string, field?: ContactField | 'code'): OrderResult => ({ ok: false, error, field });

type Visitor = { currency: Currency; country: string };

/** Checks an order, works out the price again on the server, saves it, and says what to show. */
export async function submitOrder(input: OrderInput, { currency, country }: Visitor): Promise<OrderResult> {
  const contact = cleanContact(input.contact);
  const invalid = contactProblem(contact);
  if (invalid) return problem(invalid.error, invalid.field);

  const code = normalizeCode(input.code);
  let percent = 0;
  if (code) {
    const found = await findCode(code);
    if (!isUsable(found)) {
      return problem('The code has run out since you added it. Remove it, or try another one.', 'code');
    }
    percent = found.percent;
  }

  const [prices, settings] = await Promise.all([getPrices(), getSettings()]);
  const selection = cleanSelection(input.selection);
  const quote = makeQuote({ selection, currency, prices, settings, percent });
  if (currency !== input.currency || quote.total !== input.seenTotal) {
    const total = money(quote.total, currency);
    return problem(
      `The price has changed to ${total}. Reload the page to see the new prices, then send again.`,
    );
  }

  const ref = newRef();
  const message = { contact, quote, currency, code, percent };
  try {
    const saved = await saveOrder({
      ...contact,
      ref,
      currency,
      country,
      base: selection.base,
      lines: quote.lines,
      subtotal: quote.subtotal,
      discount: quote.discount,
      code,
      percent,
      total: quote.total,
      deposit: quote.deposit,
      days: quote.days,
    });
    if (saved === 'code_invalid') {
      return problem('Someone just used the last one of this code. Remove it, or try another one.', 'code');
    }
  } catch (error) {
    console.error('Saving the order failed', error);
    if (!settings.whatsapp) return problem('The order couldn’t be saved. Try again in a moment.');
    return {
      ok: false,
      error: 'The order couldn’t be saved. Send it to us on WhatsApp instead.',
      whatsapp: whatsappLink(settings.whatsapp, orderMessage({ ...message, ref: null })),
    };
  }

  return {
    ok: true,
    ref,
    total: money(quote.total, currency),
    whatsapp: settings.whatsapp ? whatsappLink(settings.whatsapp, orderMessage({ ...message, ref })) : null,
  };
}
