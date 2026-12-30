import { MissingDatabaseError } from '@/server/supabase';

export type FormMessage = { ok: boolean; text: string } | null;

export const success = (text: string): FormMessage => ({ ok: true, text });
export const failure = (text: string): FormMessage => ({ ok: false, text });

export function saveFailed(error: unknown): FormMessage {
  console.error('Saving from the admin failed', error);
  return failure(
    error instanceof MissingDatabaseError
      ? 'Supabase belum disambungin. Isi SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY dulu.'
      : 'Gagal disimpan. Cek koneksi Supabase, atau jalanin ulang supabase/schema.sql kalau baru ganti versi.',
  );
}

export const readText = (form: FormData, name: string) => String(form.get(name) ?? '').trim();

/** NaN unless the field holds a whole number of 0 or more. */
export function readInt(form: FormData, name: string) {
  const text = readText(form, name);
  return /^\d+$/.test(text) ? Number(text) : NaN;
}

/** False for NaN too, so a typo never slips through. */
export const isBetween = (value: number, min: number, max: number) => value >= min && value <= max;
