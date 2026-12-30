import 'server-only';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const COOKIE = 'wcx_admin';
const SESSION_SECONDS = 12 * 60 * 60;
const MIN_PASSWORD_LENGTH = 8;

const password = () => process.env.ADMIN_PASSWORD ?? '';
const isHttps = () => !!process.env.VERCEL || (process.env.NEXT_PUBLIC_SITE_URL ?? '').startsWith('https');

const hash = (text: string) => createHash('sha256').update(text).digest();
const isSame = (a: string, b: string) => timingSafeEqual(hash(a), hash(b));

// Signed with the password itself: changing the password signs everyone out.
const sign = (expires: string) =>
  createHmac('sha256', hash(`wecodeux:${password()}`))
    .update(expires)
    .digest('hex');

export const isAdminReady = () => password().length >= MIN_PASSWORD_LENGTH;
export const isCorrectPassword = (attempt: string) => isAdminReady() && isSame(attempt, password());

export async function startSession() {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    sameSite: 'strict',
    secure: isHttps(),
    path: '/',
    maxAge: SESSION_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? '').split('.');
  return isAdminReady() && !!signature && Number(expires) > Date.now() && isSame(signature, sign(expires));
}

/** Call this first in every admin page and every admin action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect('/admin/login');
}
