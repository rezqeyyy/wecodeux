import type { Currency } from './catalog';

/** Smallest step a price is rounded to in each currency. */
const step: Record<Currency, number> = { MYR: 1, IDR: 1000, USD: 1 };

const symbol: Record<Currency, string> = { MYR: 'RM ', IDR: 'Rp ', USD: 'US$' };

export function roundTo(amount: number, currency: Currency) {
  return Math.round(amount / step[currency]) * step[currency];
}

/** Symbol and digits apart, for places that style them differently. */
export function moneyParts(amount: number, currency: Currency) {
  const locale = currency === 'IDR' ? 'id-ID' : 'en-US';
  return { symbol: symbol[currency], digits: amount.toLocaleString(locale) };
}

export function money(amount: number, currency: Currency) {
  const parts = moneyParts(amount, currency);
  return parts.symbol + parts.digits;
}
