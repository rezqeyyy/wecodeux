import type { Currency } from '@/domain/catalog';
import type { Contact, ContactField } from '@/domain/order';
import type { Selection } from '@/domain/quote';

export type OrderInput = {
  selection: Selection;
  contact: Contact;
  code: string;
  currency: Currency;
  /** The total on the visitor's screen. The server refuses the order if its own total differs. */
  seenTotal: number;
};

export type OrderResult =
  | { ok: true; ref: string; total: string; whatsapp: string | null }
  | { ok: false; error: string; field?: ContactField | 'code'; whatsapp?: string };

export type CodeResult = { ok: true; code: string; percent: number } | { ok: false; error: string };
export type AppliedCode = { code: string; percent: number };
