'use server';
import { revalidatePath } from 'next/cache';
import { currencies, defaultPrices, priceNames, type Prices } from '@/domain/catalog';
import { requireAdmin } from '@/server/auth';
import { savePrices, saveSettings } from '@/server/repositories/config';
import { failure, isBetween, readInt, readText, saveFailed, success, type FormMessage } from '../form';

const MAX_PAYMENT_INFO = 600;
const MAX_PRICE = 10_000_000_000;

export async function updatePrices(_previous: FormMessage, form: FormData): Promise<FormMessage> {
  await requireAdmin();
  const prices: Prices = {};
  for (const id of Object.keys(defaultPrices)) {
    prices[id] = { ...defaultPrices[id] };
    for (const currency of currencies) {
      const digits = readText(form, `${id}.${currency}`).replace(/[.,\s]/g, '');
      if (!/^\d+$/.test(digits) || Number(digits) > MAX_PRICE) {
        return failure(`Harga ${priceNames[id]} (${currency}) belum benar. Isi angka bulat.`);
      }
      prices[id][currency] = Number(digits);
    }
  }
  try {
    await savePrices(prices);
  } catch (error) {
    return saveFailed(error);
  }
  revalidatePath('/', 'layout');
  return success('Harga baru udah tampil di web.');
}

function readInstagram(form: FormData) {
  return readText(form, 'instagram')
    .replace(/^.*instagram\.com\//, '')
    .replace(/\?.*$/, '')
    .replace(/[@/\s]/g, '');
}

export async function updateSettings(_previous: FormMessage, form: FormData): Promise<FormMessage> {
  await requireAdmin();
  const settings = {
    whatsapp: readText(form, 'whatsapp').replace(/\D/g, ''),
    instagram: readInstagram(form),
    deposit: readInt(form, 'deposit'),
    revisions: readInt(form, 'revisions'),
    guarantee: readInt(form, 'guarantee'),
    rush: readInt(form, 'rush'),
    paymentInfo: {
      MYR: readText(form, 'pay_MYR').slice(0, MAX_PAYMENT_INFO),
      IDR: readText(form, 'pay_IDR').slice(0, MAX_PAYMENT_INFO),
      USD: readText(form, 'pay_USD').slice(0, MAX_PAYMENT_INFO),
    },
  };
  if (settings.whatsapp && !/^[1-9]\d{8,14}$/.test(settings.whatsapp)) {
    return failure('Nomor WhatsApp harus pakai kode negara, contoh 60123456789 atau 628123456789.');
  }
  if (settings.instagram && !/^[\w.]{1,30}$/.test(settings.instagram)) {
    return failure('Username Instagram belum benar.');
  }
  if (!isBetween(settings.deposit, 10, 90)) return failure('DP harus antara 10 dan 90 persen.');
  if (!isBetween(settings.revisions, 1, 20)) return failure('Revisi harus antara 1 dan 20 kali.');
  if (!isBetween(settings.guarantee, 0, 365)) return failure('Garansi harus antara 0 dan 365 hari.');
  if (!isBetween(settings.rush, 0, 200)) return failure('Biaya kilat harus antara 0 dan 200 persen.');

  try {
    await saveSettings(settings);
  } catch (error) {
    return saveFailed(error);
  }
  revalidatePath('/', 'layout');
  return success('Pengaturan tersimpan.');
}
