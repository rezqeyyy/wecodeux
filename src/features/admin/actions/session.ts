'use server';
import { redirect } from 'next/navigation';
import { endSession, isAdminReady, isCorrectPassword, startSession } from '@/server/auth';
import { isRateLimited } from '@/server/rate-limit';
import { failure, type FormMessage } from '../form';

export async function login(_previous: FormMessage, form: FormData): Promise<FormMessage> {
  if (!isAdminReady()) return failure('ADMIN_PASSWORD belum diisi (minimal 8 huruf).');
  if (await isRateLimited('login', { max: 6, minutes: 15 })) {
    return failure('Terlalu banyak percobaan. Tunggu 15 menit.');
  }
  if (!isCorrectPassword(String(form.get('password') ?? ''))) return failure('Password salah.');
  await startSession();
  redirect('/admin');
}

export async function logout() {
  await endSession();
  redirect('/admin/login');
}
