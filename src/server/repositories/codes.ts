import 'server-only';
import type { NewRedeemCode, RedeemCode } from '@/domain/code';
import { supabase, unwrap } from '../supabase';

const UNIQUE_VIOLATION = '23505';

export async function findCode(code: string) {
  return unwrap(
    await supabase().from('codes').select('*').eq('code', code).maybeSingle(),
  ) as RedeemCode | null;
}

export async function listCodes() {
  const query = supabase().from('codes').select('*').order('created_at', { ascending: false });
  return unwrap(await query) as RedeemCode[];
}

/** False when the code already exists. */
export async function addCode(code: NewRedeemCode) {
  const { error } = await supabase().from('codes').insert(code);
  if (error?.code === UNIQUE_VIOLATION) return false;
  if (error) throw new Error(error.message);
  return true;
}

export async function setCodeActive(code: string, active: boolean) {
  unwrap(await supabase().from('codes').update({ active }).eq('code', code));
}

export async function deleteCode(code: string) {
  unwrap(await supabase().from('codes').delete().eq('code', code));
}
