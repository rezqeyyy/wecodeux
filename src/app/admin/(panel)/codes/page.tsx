import { codeState } from '@/domain/code';
import { createCode, removeCode, toggleCode } from '@/features/admin/actions/codes';
import { ActionForm } from '@/features/admin/components/ActionForm';
import { ConfirmButton } from '@/features/admin/components/ConfirmButton';
import { codeStateName, day } from '@/features/admin/labels';
import { requireAdmin } from '@/server/auth';
import { hasDatabase } from '@/server/supabase';
import { listCodes } from '@/server/repositories/codes';

export default async function Codes() {
  await requireAdmin();
  const list = hasDatabase ? await listCodes() : [];
  return (
    <>
      <h1>Kode diskon</h1>
      <div className="card">
        <h2>Bikin kode baru</h2>
        <ActionForm action={createCode} button="Bikin kode" clear>
          <div className="grid">
            <label className="f">
              Kode
              <input
                name="code"
                placeholder="HEMAT10"
                maxLength={24}
                required
                style={{ textTransform: 'uppercase' }}
              />
            </label>
            <label className="f">
              Diskon (%)
              <input name="percent" inputMode="numeric" placeholder="10" required />
            </label>
            <label className="f">
              Batas pemakaian (boleh kosong)
              <input name="max_uses" inputMode="numeric" placeholder="20" />
            </label>
            <label className="f">
              Berlaku sampai (boleh kosong)
              <input name="expires_at" type="date" />
            </label>
            <label className="f">
              Catatan (boleh kosong)
              <input name="note" placeholder="Buat teman kampus" maxLength={120} />
            </label>
          </div>
        </ActionForm>
      </div>
      <div className="card">
        <h2>Semua kode</h2>
        {list.length ? (
          <div className="scroll" tabIndex={0} role="region" aria-label="Daftar kode">
            <table>
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Diskon</th>
                  <th>Dipakai</th>
                  <th>Sampai</th>
                  <th>Status</th>
                  <th>Catatan</th>
                  <th>
                    <span className="vh">Aksi</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {list.map((c) => (
                  <tr key={c.code}>
                    <td>
                      <b>{c.code}</b>
                    </td>
                    <td>{c.percent}%</td>
                    <td>
                      {c.used}
                      {c.max_uses !== null && ` dari ${c.max_uses}`}
                    </td>
                    <td>{c.expires_at ? day(c.expires_at) : 'Selamanya'}</td>
                    <td>
                      <span className={codeState(c) === 'active' ? 'st new' : 'st'}>
                        {codeStateName[codeState(c)]}
                      </span>
                    </td>
                    <td>{c.note}</td>
                    <td style={{ display: 'flex', gap: 16 }}>
                      <form action={toggleCode}>
                        <input type="hidden" name="code" value={c.code} />
                        <input type="hidden" name="active" value={c.active ? '0' : '1'} />
                        <button className="plain">{c.active ? 'Matiin' : 'Aktifin'}</button>
                      </form>
                      <form action={removeCode}>
                        <input type="hidden" name="code" value={c.code} />
                        <ConfirmButton ask={`Hapus kode ${c.code}?`}>Hapus</ConfirmButton>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="muted">Belum ada kode. Bikin yang pertama di atas, terus kasih ke calon klien lu.</p>
        )}
      </div>
    </>
  );
}
