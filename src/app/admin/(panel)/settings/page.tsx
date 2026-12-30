import { currencies } from '@/domain/catalog';
import { updateSettings } from '@/features/admin/actions/config';
import { ActionForm } from '@/features/admin/components/ActionForm';
import { requireAdmin } from '@/server/auth';
import { getSettings } from '@/server/repositories/config';

export default async function SettingsPage() {
  await requireAdmin();
  const s = await getSettings();
  return (
    <>
      <h1>Pengaturan</h1>
      <div className="card">
        <ActionForm action={updateSettings} button="Simpan pengaturan">
          <div className="grid">
            <label className="f">
              Nomor WhatsApp, pakai kode negara
              <input name="whatsapp" inputMode="tel" defaultValue={s.whatsapp} placeholder="60123456789" />
            </label>
            <label className="f">
              Username Instagram
              <input name="instagram" defaultValue={s.instagram} placeholder="username, tanpa @" />
            </label>
            <label className="f">
              DP (%)
              <input name="deposit" inputMode="numeric" defaultValue={s.deposit} />
            </label>
            <label className="f">
              Berapa kali revisi
              <input name="revisions" inputMode="numeric" defaultValue={s.revisions} />
            </label>
            <label className="f">
              Garansi perbaikan (hari)
              <input name="guarantee" inputMode="numeric" defaultValue={s.guarantee} />
            </label>
            <label className="f">
              Biaya pengerjaan kilat (%)
              <input name="rush" inputMode="numeric" defaultValue={s.rush} />
            </label>
          </div>
          {currencies.map((currency) => (
            <label className="f" key={currency}>
              Cara bayar DP buat klien {currency}
              <textarea
                name={`pay_${currency}`}
                defaultValue={s.paymentInfo[currency]}
                placeholder={'Nama bank\nNomor rekening\nAtas nama'}
              />
            </label>
          ))}
        </ActionForm>
        <p className="muted" style={{ marginTop: 14 }}>
          Angka DP, revisi, dan garansi otomatis ikut berubah di semua halaman web. Cara bayar cuma muncul di
          halaman cek pesanan, waktu pesanannya masuk tahap pembayaran.
        </p>
      </div>
    </>
  );
}
