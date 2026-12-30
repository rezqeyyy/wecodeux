import 'server-only';
import { cookies, headers } from 'next/headers';
import { currencies, currencyForCountry, type Currency } from '@/domain/catalog';

const CURRENCY_COOKIE = 'currency';
const ONE_YEAR = 60 * 60 * 24 * 365;

/** Two-letter country from the host (Vercel or Cloudflare). Empty on your own laptop. */
export async function getCountry() {
  const h = await headers();
  const country = (h.get('x-vercel-ip-country') ?? h.get('cf-ipcountry') ?? '').toUpperCase();
  return /^[A-Z]{2}$/.test(country) ? country : '';
}

/** The visitor's own choice wins, otherwise the country decides. */
export async function getCurrency(): Promise<Currency> {
  const chosen = (await cookies()).get(CURRENCY_COOKIE)?.value as Currency;
  return currencies.includes(chosen) ? chosen : currencyForCountry(await getCountry());
}

export async function rememberCurrency(currency: Currency) {
  (await cookies()).set(CURRENCY_COOKIE, currency, { maxAge: ONE_YEAR, sameSite: 'lax', path: '/' });
}

export async function getIp() {
  return ((await headers()).get('x-forwarded-for') ?? 'local').split(',')[0].trim();
}
