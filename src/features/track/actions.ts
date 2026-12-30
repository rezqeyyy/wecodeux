'use server';
import { revalidatePath } from 'next/cache';
import { normalizeRef } from '@/domain/order';
import { MAX_RECEIPT_BYTES, receiptKind } from '@/domain/receipt';
import { isRateLimited } from '@/server/rate-limit';
import { claimPayment, getOrder } from '@/server/repositories/orders';
import { deleteReceipt, saveReceipt } from '@/server/repositories/receipts';

export type ReceiptResult = { ok: boolean; error?: string };

const refuse = (error: string): ReceiptResult => ({ ok: false, error });

/** Stores the receipt and tells the admins to look. This never moves the order by itself. */
export async function sendReceipt(form: FormData): Promise<ReceiptResult> {
  const ref = normalizeRef(String(form.get('ref')));
  const file = form.get('receipt');
  if (!ref) return refuse('This order code isn’t right.');
  if (!(file instanceof File) || !file.size) return refuse('Choose a file first.');
  if (file.size > MAX_RECEIPT_BYTES) return refuse('This file is over 4 MB. Send a smaller one.');
  if (await isRateLimited('receipt', { max: 10, minutes: 10 })) {
    return refuse('Too many tries. Wait ten minutes, then try again.');
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  const kind = receiptKind(bytes);
  if (!kind) return refuse('We can’t open this file. Send a JPG, PNG, WebP or PDF.');

  try {
    const order = await getOrder(ref);
    if (order?.status !== 'payment') return refuse('This order isn’t waiting for a payment.');
    const path = await saveReceipt(ref, bytes, kind);
    const saved = await claimPayment(ref, path).catch(async (error) => {
      await deleteReceipt(path);
      throw error;
    });
    await deleteReceipt(saved ? order.receipt_path : path);
    revalidatePath(`/track/${ref}`);
    return saved ? { ok: true } : refuse('This order isn’t waiting for a payment.');
  } catch (error) {
    console.error('Saving a receipt failed', error);
    return refuse('That didn’t go through. Try again in a moment.');
  }
}
