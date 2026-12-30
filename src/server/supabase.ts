import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export class MissingDatabaseError extends Error {
  constructor() {
    super('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.');
    this.name = 'MissingDatabaseError';
  }
}

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
let client: SupabaseClient | undefined;

export const hasDatabase = !!SUPABASE_URL && !!SUPABASE_SERVICE_ROLE_KEY;

/** Uses the service role key, which can read everything. Never import this from a client component. */
export function supabase() {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) throw new MissingDatabaseError();
  client ??= createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
  return client;
}

type Result<T> = { data: T; error: { message: string } | null };

/** Supabase reports problems in the result. This turns them into real errors. */
export function unwrap<T>({ data, error }: Result<T>): T {
  if (error) throw new Error(error.message);
  return data;
}
