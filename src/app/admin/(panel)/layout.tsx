import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { logout } from '@/features/admin/actions/session';
import { AdminNav } from '@/features/admin/components/AdminNav';
import { Logo } from '@/components/layout/Logo';
import { requireAdmin } from '@/server/auth';
import { getSettings } from '@/server/repositories/config';
import { hasDatabase } from '@/server/supabase';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Admin', robots: { index: false } };

export default async function Panel({ children }: { children: ReactNode }) {
  await requireAdmin();
  const s = await getSettings();
  return (
    <div className="adm" lang="id">
      <header className="dark">
        <nav className="wrap" aria-label="Admin">
          <Logo />
          <AdminNav />
          <form action={logout} style={{ marginLeft: 'auto' }}>
            <button className="plain">Keluar</button>
          </form>
        </nav>
      </header>
      <main className="wrap">
        {!hasDatabase && (
          <p className="warn">
            <b>Supabase belum disambungin.</b> Pesanan dan perubahan belum bisa disimpan. Isi SUPABASE_URL dan
            SUPABASE_SERVICE_ROLE_KEY, terus jalanin ulang.
          </p>
        )}
        {hasDatabase && !s.whatsapp && (
          <p className="warn">
            Nomor WhatsApp masih kosong, jadi tombol WhatsApp belum muncul di web. Isi di Pengaturan.
          </p>
        )}
        {children}
      </main>
    </div>
  );
}
