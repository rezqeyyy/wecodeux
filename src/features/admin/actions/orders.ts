'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { nextStage, orderStatuses, type OrderStatus } from '@/domain/order';
import { requireAdmin } from '@/server/auth';
import {
  clearPaymentClaim,
  deleteOrder,
  getOrder,
  moveOrder,
  updateOrder,
} from '@/server/repositories/orders';
import { deleteReceipt } from '@/server/repositories/receipts';
import { failure, readText, saveFailed, success, type FormMessage } from '../form';

const MAX_NOTE = 2000;

const readStatus = (form: FormData, name: string) =>
  orderStatuses.find((status) => status === readText(form, name)) as OrderStatus | undefined;

function refresh() {
  revalidatePath('/admin', 'layout');
  revalidatePath('/track/[ref]', 'page');
}

/** The big button: approves the current step and moves the order to the next one. */
export async function approveStage(_previous: FormMessage, form: FormData): Promise<FormMessage> {
  await requireAdmin();
  const from = readStatus(form, 'from');
  const to = from && nextStage(from);
  if (!to) return failure('Pesanan ini nggak punya tahap berikutnya.');
  try {
    const moved = await moveOrder(readText(form, 'ref'), from, to);
    refresh();
    return moved ? success('Tahap diperbarui.') : failure('Tahapnya udah berubah. Cek lagi statusnya.');
  } catch (error) {
    return saveFailed(error);
  }
}

/** The customer said they paid, but nothing arrived. Asks them again on the tracking page. */
export async function rejectPayment(_previous: FormMessage, form: FormData): Promise<FormMessage> {
  await requireAdmin();
  try {
    await clearPaymentClaim(readText(form, 'ref'));
  } catch (error) {
    return saveFailed(error);
  }
  refresh();
  return success('Klien diminta bayar lagi di halaman ceknya.');
}

export async function saveOrder(_previous: FormMessage, form: FormData): Promise<FormMessage> {
  await requireAdmin();
  const status = readStatus(form, 'status');
  if (!status) return failure('Status nggak dikenal.');
  try {
    await updateOrder(readText(form, 'ref'), {
      status,
      public_note: readText(form, 'public_note').slice(0, MAX_NOTE),
      admin_note: readText(form, 'admin_note').slice(0, MAX_NOTE),
    });
  } catch (error) {
    return saveFailed(error);
  }
  refresh();
  return success('Tersimpan.');
}

export async function removeOrder(form: FormData) {
  await requireAdmin();
  const ref = readText(form, 'ref');
  const order = await getOrder(ref);
  await deleteOrder(ref);
  await deleteReceipt(order?.receipt_path ?? null);
  redirect('/admin');
}
