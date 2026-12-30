import 'server-only';
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAdminCred, saveAdminCred, type AdminCred } from './repositories/admin';

const COOKIE = 'wcx_admin';
const SESSION_SECONDS = 12 * 60 * 60;
export const MIN_PASSWORD_LENGTH = 8;

const isHttps = () => !!process.env.VERCEL || (process.env.NEXT_PUBLIC_SITE_URL ?? '').startsWith('https');
const derive = (password: string, salt: string) => scryptSync(password, salt, 32);
const sameBytes = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

export const passwordLongEnough = (password: string) => password.length >= MIN_PASSWORD_LENGTH;

/** Turns a new password into a salt and a hash to store. The password itself is never saved. */
export function makeCred(password: string): AdminCred {
  const salt = randomBytes(16).toString('hex');
  return { salt, hash: derive(password, salt).toString('hex') };
}

export function passwordMatches(attempt: string, cred: AdminCred) {
  return sameBytes(derive(attempt, cred.salt), Buffer.from(cred.hash, 'hex'));
}

export async function setPassword(password: string) {
  const cred = makeCred(password);
  await saveAdminCred(cred);
  return cred;
}

// The cookie is signed with the stored hash, so changing the password signs everyone out.
const sign = (hash: string, expires: string) => createHmac('sha256', hash).update(expires).digest('hex');

export async function startSession(cred: AdminCred) {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(cred.hash, expires)}`, {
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

/** True only when a password is set. On a database hiccup it says "set", so the setup form never shows by mistake. */
export async function isAdminReady() {
  try {
    return !!(await getAdminCred());
  } catch {
    return true;
  }
}

/** True when no password is set yet and the database is reachable: time for the first-run setup. */
export async function noAdminYet() {
  try {
    return (await getAdminCred()) === null;
  } catch {
    return false;
  }
}

export async function isAdmin() {
  try {
    const cred = await getAdminCred();
    if (!cred) return false;
    const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? '').split('.');
    if (!signature || !(Number(expires) > Date.now())) return false;
    return sameBytes(Buffer.from(signature), Buffer.from(sign(cred.hash, expires)));
  } catch {
    return false;
  }
}

/** Call this first in every admin page and every admin action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect('/admin/login');
}
