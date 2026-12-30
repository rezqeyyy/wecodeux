import type { Currency } from './catalog';
import { money } from './money';
import type { Quote, QuoteLine } from './quote';

/** The four steps a customer can follow, in order. */
export const orderStages = ['checking', 'payment', 'building', 'done'] as const;
export const orderStatuses = [...orderStages, 'cancelled'] as const;
export type OrderStage = (typeof orderStages)[number];
export type OrderStatus = (typeof orderStatuses)[number];

export type Contact = { name: string; business: string; contact: string; notes: string };
export type ContactField = keyof Contact;

export type NewOrder = Contact & {
  ref: string;
  currency: Currency;
  country: string;
  base: string;
  lines: QuoteLine[];
  subtotal: number;
  discount: number;
  code: string;
  percent: number;
  total: number;
  /** Paid before work starts. Fixed when the order is placed, so later settings don't change it. */
  deposit: number;
  days: number;
};
export type Order = NewOrder & {
  created_at: string;
  updated_at: string;
  status: OrderStatus;
  /** Set when the customer says they paid. An admin still has to approve it. */
  payment_claimed_at: string | null;
  /** Where the payment receipt is stored. Only admins can open it. */
  receipt_path: string | null;
  /** Shown to the customer on the tracking page. */
  public_note: string;
  admin_note: string;
};

/** Status names from before customers could follow their order. */
const oldStatuses: Record<string, OrderStatus> = {
  new: 'checking',
  talking: 'checking',
  deposit: 'building',
  live: 'done',
};

/** Fills in what a database without the latest supabase/schema.sql doesn't have yet. */
export function completeOrder(row: Omit<Order, 'status'> & { status: string }): Order {
  return {
    ...row,
    status: oldStatuses[row.status] ?? (row.status as OrderStatus),
    deposit: row.deposit ?? Math.round(row.total * 0.4),
    public_note: row.public_note ?? '',
    payment_claimed_at: row.payment_claimed_at ?? null,
    receipt_path: row.receipt_path ?? null,
    updated_at: row.updated_at ?? row.created_at,
  };
}

/** The step after this one, or null at the end of the road. */
export function nextStage(status: OrderStatus): OrderStage | null {
  if (status === 'cancelled') return null;
  return orderStages[orderStages.indexOf(status) + 1] ?? null;
}

/** Reads an order code the way people type it: lower case, with spaces, or without WX in front. */
export function normalizeRef(raw: string) {
  const letters = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  const code = /^WX(.{6}|.{8})$/.test(letters) ? letters.slice(2) : letters;
  return /^(.{6}|.{8})$/.test(code) ? `WX-${code}` : null;
}

export const contactLimits: Record<ContactField, number> = {
  name: 80,
  business: 60,
  contact: 80,
  notes: 600,
};

export function cleanContact(input: Partial<Record<ContactField, unknown>>): Contact {
  const text = (field: ContactField) =>
    String(input[field] ?? '')
      .trim()
      .slice(0, contactLimits[field]);
  return { name: text('name'), business: text('business'), contact: text('contact'), notes: text('notes') };
}

const isEmail = (value: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
const isPhone = (value: string) => value.replace(/\D/g, '').length >= 8;

export function contactProblem(contact: Contact): { field: ContactField; error: string } | null {
  if (!contact.name) return { field: 'name', error: 'Add your name, so we know who is asking.' };
  if (!isEmail(contact.contact) && !isPhone(contact.contact)) {
    return { field: 'contact', error: 'Add a WhatsApp number with country code, or an email address.' };
  }
  return null;
}

type MessageInput = {
  ref: string | null;
  contact: Contact;
  quote: Quote;
  currency: Currency;
  code: string;
  percent: number;
};

/** The text a customer sends on WhatsApp. Without `ref` it is a request, not a saved order. */
export function orderMessage({ ref, contact, quote, currency, code, percent }: MessageInput) {
  const intro = ref ? `I just sent order ${ref}.` : 'I want to order this website.';
  const lines = [`Hi WeCodeUX, this is ${contact.name}. ${intro}`, ''];
  for (const line of quote.lines) lines.push(`• ${line.name}: ${money(line.amount, currency)}`);
  if (quote.discount) lines.push(`• Code ${code} (${percent}% off): -${money(quote.discount, currency)}`);
  lines.push('', `Total: ${money(quote.total, currency)}`);
  if (contact.notes) lines.push('', `Notes: ${contact.notes}`);
  return lines.join('\n');
}

export function whatsappLink(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
