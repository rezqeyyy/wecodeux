import 'server-only';
import { cache } from 'react';
import { hasDatabase, supabase, unwrap } from '../supabase';

/** The admin password, stored hashed. Never the password itself. */
export type AdminCred = { salt: string; hash: string };

/** The saved admin credentials, or null when none is set yet. Throws if the database can't be read. */
export const getAdminCred = cache(async (): Promise<AdminCred | null> => {
  if (!hasDatabase) return null;
  const row = unwrap(await supabase().from('config').select('value').eq('key', 'admin').maybeSingle());
  const value = row?.value as Partial<AdminCred> | undefined;
  return value?.salt && value?.hash ? { salt: value.salt, hash: value.hash } : null;
});

export async function saveAdminCred(cred: AdminCred) {
  unwrap(await supabase().from('config').upsert({ key: 'admin', value: cred }));
}
