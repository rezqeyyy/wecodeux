import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { login } from '@/features/admin/actions/session';
import { ActionForm } from '@/features/admin/components/ActionForm';
import { Logo } from '@/components/layout/Logo';
import { Field } from '@/features/pixels/Field';
import { isAdmin, noAdminYet } from '@/server/auth';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Admin', robots: { index: false } };

export default async function Login() {
  if (await isAdmin()) redirect('/admin');
  const first = await noAdminYet();
  return (
    <main className="hero dark" lang="id">
      <Field />
      <div className="wrap nav">
        <Logo />
      </div>
      <div className="wrap" style={{ marginBlock: 'auto', paddingBlock: 40 }}>
        <div className="card" style={{ background: '#fff', color: 'var(--ink)', maxWidth: 440 }}>
          <h1 style={{ fontSize: '2.25rem', marginBottom: 18 }}>
            {first ? 'Buat password ' : 'Masuk '}
            <b>admin</b>
          </h1>
          {first && (
            <p className="muted" style={{ marginBottom: 18 }}>
              Ini pertama kali. Password yang kamu buat di sini kesimpan di database, dipakai buat masuk admin
              nanti. Minimal 8 huruf, catat baik-baik.
            </p>
          )}
          <ActionForm action={login} button={first ? 'Buat & masuk' : 'Masuk'}>
            <label className="f">
              Password
              <input
                name="password"
                type="password"
                autoComplete={first ? 'new-password' : 'current-password'}
                required
              />
            </label>
            {first && (
              <label className="f">
                Ulangi password
                <input name="confirm" type="password" autoComplete="new-password" required />
              </label>
            )}
          </ActionForm>
        </div>
      </div>
    </main>
  );
}
