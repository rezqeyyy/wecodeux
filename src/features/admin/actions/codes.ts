'use server';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/server/auth';
import { addCode, deleteCode, setCodeActive } from '@/server/repositories/codes';
import { failure, isBetween, readInt, readText, saveFailed, success, type FormMessage } from '../form';

const PAGE = '/admin/codes';
const END_OF_DAY = 'T23:59:59+08:00';

export async function createCode(_previous: FormMessage, form: FormData): Promise<FormMessage> {
  await requireAdmin();
  const code = readText(form, 'code').toUpperCase();
  const percent = readInt(form, 'percent');
  const maxUses = readText(form, 'max_uses') ? readInt(form, 'max_uses') : null;
  const lastDay = readText(form, 'expires_at');

  if (!/^[A-Z0-9-]{3,24}$/.test(code)) {
    return failure('Kode harus 3-24 karakter: huruf, angka, atau tanda hubung.');
  }
  if (!isBetween(percent, 1, 90)) return failure('Diskon harus antara 1 dan 90 persen.');
  if (maxUses !== null && !isBetween(maxUses, 1, 100_000)) {
    return failure('Batas pemakaian harus angka di atas 0, atau kosongin.');
  }
  if (lastDay && !/^\d{4}-\d{2}-\d{2}$/.test(lastDay)) return failure('Tanggalnya nggak kebaca.');

  try {
    const added = await addCode({
      code,
      percent,
      max_uses: maxUses,
      expires_at: lastDay ? new Date(lastDay + END_OF_DAY).toISOString() : null,
      note: readText(form, 'note').slice(0, 120),
    });
    if (!added) return failure(`Kode ${code} udah ada.`);
  } catch (error) {
    return saveFailed(error);
  }
  revalidatePath(PAGE);
  return success(`Kode ${code} aktif.`);
}

export async function toggleCode(form: FormData) {
  await requireAdmin();
  await setCodeActive(readText(form, 'code'), readText(form, 'active') === '1');
  revalidatePath(PAGE);
}

export async function removeCode(form: FormData) {
  await requireAdmin();
  await deleteCode(readText(form, 'code'));
  revalidatePath(PAGE);
}
