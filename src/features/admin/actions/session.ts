'use server';
import { redirect } from 'next/navigation';
import { endSession, passwordLongEnough, passwordMatches, setPassword, startSession } from '@/server/auth';
import { getAdminCred } from '@/server/repositories/admin';
import { isRateLimited } from '@/server/rate-limit';
import { failure, saveFailed, success, type FormMessage } from '../form';

export async function login(_previous: FormMessage, form: FormData): Promise<FormMessage> {
  const password = String(form.get('password') ?? '');

  let cred;
  try {
    cred = await getAdminCred();
  } catch (error) {
    return saveFailed(error);
  }

  // First run: no password yet, so this sets it.
  if (!cred) {
    if (!passwordLongEnough(password)) return failure('Password minimal 8 huruf.');
    if (password !== String(form.get('confirm') ?? '')) return failure('Dua password-nya belum sama.');
    try {
      await startSession(await setPassword(password));
    } catch (error) {
      return saveFailed(error);
    }
    redirect('/admin');
  }

  if (await isRateLimited('login', { max: 6, minutes: 15 })) {
    return failure('Terlalu banyak percobaan. Tunggu 15 menit.');
  }
  if (!passwordMatches(password, cred)) return failure('Password salah.');
  await startSession(cred);
  redirect('/admin');
}

export async function changePassword(_previous: FormMessage, form: FormData): Promise<FormMessage> {
  let cred;
  try {
    cred = await getAdminCred();
  } catch (error) {
    return saveFailed(error);
  }
  if (!cred) return failure('Belum ada password admin.');
  if (!passwordMatches(String(form.get('current') ?? ''), cred)) {
    return failure('Password sekarang salah.');
  }
  const next = String(form.get('next') ?? '');
  if (!passwordLongEnough(next)) return failure('Password baru minimal 8 huruf.');
  if (next !== String(form.get('confirm') ?? '')) return failure('Dua password baru belum sama.');
  try {
    // Re-signs the session with the new hash, so this device stays logged in and the others drop out.
    await startSession(await setPassword(next));
  } catch (error) {
    return saveFailed(error);
  }
  return success('Password admin diganti.');
}

export async function logout() {
  await endSession();
  redirect('/admin/login');
}
