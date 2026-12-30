'use server';
import { currencies, type Currency } from '@/domain/catalog';
import { isUsable, normalizeCode } from '@/domain/code';
import { findCode } from '@/server/repositories/codes';
import { isRateLimited } from '@/server/rate-limit';
import { getCountry, getCurrency, rememberCurrency } from '@/server/region';
import { submitOrder } from './submit-order';
import type { CodeResult, OrderInput, OrderResult } from './types';

export async function setCurrency(currency: Currency) {
  if (currencies.includes(currency)) await rememberCurrency(currency);
}

export async function checkCode(raw: string): Promise<CodeResult> {
  if (await isRateLimited('code', { max: 12, minutes: 10 })) {
    return { ok: false, error: 'Too many tries. Wait ten minutes, then try again.' };
  }
  try {
    const found = await findCode(normalizeCode(raw));
    if (!isUsable(found)) return { ok: false, error: 'This code isn’t valid, or it has run out.' };
    return { ok: true, code: found.code, percent: found.percent };
  } catch (error) {
    console.error('Checking the code failed', error);
    return { ok: false, error: 'The code couldn’t be checked. Try again in a moment.' };
  }
}

export async function sendOrder(input: OrderInput): Promise<OrderResult> {
  if (await isRateLimited('order', { max: 10, minutes: 60 })) {
    return { ok: false, error: 'You have sent several orders already. Try again in an hour.' };
  }
  const [currency, country] = await Promise.all([getCurrency(), getCountry()]);
  try {
    return await submitOrder(input, { currency, country });
  } catch (error) {
    console.error('Sending the order failed', error);
    return { ok: false, error: 'The order couldn’t be sent. Try again in a moment.' };
  }
}
