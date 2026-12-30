import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { login } from '@/features/admin/actions/session';
import { ActionForm } from '@/features/admin/components/ActionForm';
import { Logo } from '@/components/layout/Logo';
import { Field } from '@/features/pixels/Field';
import { isAdminReady, isAdmin } from '@/server/auth';

export const metadata: Metadata = { title: 'Admin', robots: { index: false } };

export default async function Login() {
  if (await isAdmin()) redirect('/admin');
  return (
    <main className="hero dark" lang="id">
      <Field />
      <div className="wrap nav">
        <Logo />
      </div>
      <div className="wrap" style={{ marginBlock: 'auto', paddingBlock: 40 }}>
        <div className="card" style={{ background: '#fff', color: 'var(--ink)', maxWidth: 440 }}>
          <h1 style={{ fontSize: '2.25rem', marginBottom: 18 }}>
            Masuk <b>admin</b>
          </h1>
          {!isAdminReady() && (
            <p className="warn">
              ADMIN_PASSWORD belum diisi. Tambahin di .env.local (atau di Vercel), minimal 8 huruf, terus
              jalanin ulang.
            </p>
          )}
          <ActionForm action={login} button="Masuk">
            <label className="f">
              Password
              <input name="password" type="password" autoComplete="current-password" required />
            </label>
          </ActionForm>
        </div>
      </div>
    </main>
  );
}
