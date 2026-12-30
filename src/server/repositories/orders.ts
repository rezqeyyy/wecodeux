import 'server-only';
import { completeOrder, type NewOrder, type Order, type OrderStatus } from '@/domain/order';
import { supabase, unwrap } from '../supabase';

const MAX_ORDERS = 500;

/** Saves the order and uses up its code in one step. See place_order in supabase/schema.sql. */
export async function saveOrder(order: NewOrder) {
  return unwrap(await supabase().rpc('place_order', { p: order })) as 'ok' | 'code_invalid';
}

export async function listOrders() {
  const query = supabase()
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(MAX_ORDERS);
  return (unwrap(await query) as Order[]).map(completeOrder);
}

/** False when supabase/schema.sql has changed since it was last run. */
export async function isSchemaCurrent() {
  const { error } = await supabase().from('orders').select('receipt_path').limit(1);
  return error?.code !== '42703';
}

export async function getOrder(ref: string) {
  const query = supabase().from('orders').select('*').eq('ref', ref).maybeSingle();
  const row = unwrap(await query) as Order | null;
  return row && completeOrder(row);
}

type OrderChange = Pick<Order, 'status' | 'public_note' | 'admin_note'>;

export async function updateOrder(ref: string, change: OrderChange) {
  const now = new Date().toISOString();
  unwrap(
    await supabase()
      .from('orders')
      .update({ ...change, updated_at: now })
      .eq('ref', ref),
  );
}

/** Moves an order on, but only from the step the admin was looking at. False when it already moved. */
export async function moveOrder(ref: string, from: OrderStatus, to: OrderStatus) {
  const change = { status: to, payment_claimed_at: null, updated_at: new Date().toISOString() };
  const query = supabase().from('orders').update(change).eq('ref', ref).eq('status', from).select('ref');
  return (unwrap(await query) ?? []).length > 0;
}

/** The customer sent a receipt. This never moves the order by itself. */
export async function claimPayment(ref: string, receiptPath: string) {
  const change = { payment_claimed_at: new Date().toISOString(), receipt_path: receiptPath };
  const query = supabase().from('orders').update(change).eq('ref', ref).eq('status', 'payment').select('ref');
  return (unwrap(await query) ?? []).length > 0;
}

export async function clearPaymentClaim(ref: string) {
  unwrap(await supabase().from('orders').update({ payment_claimed_at: null }).eq('ref', ref));
}

export async function deleteOrder(ref: string) {
  unwrap(await supabase().from('orders').delete().eq('ref', ref));
}
