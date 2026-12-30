import Link from 'next/link';
import { notFound } from 'next/navigation';
import { currencyForCountry } from '@/domain/catalog';
import { site } from '@/content/site';
import { whatsappLink } from '@/domain/order';
import { StagePanel } from '@/features/admin/components/StagePanel';
import { requireAdmin } from '@/server/auth';
import { when } from '@/features/admin/labels';
import { money } from '@/domain/money';
import { getOrder } from '@/server/repositories/orders';

export default async function OrderDetail({ params }: { params: Promise<{ ref: string }> }) {
  await requireAdmin();
  const o = await getOrder((await params).ref);
  if (!o) notFound();
  const m = (n: number) => money(n, o.currency);
  const mail = o.contact.includes('@');
  const digits = o.contact.replace(/\D/g, '');
  const hi = `Hi ${o.name}, this is WeCodeUX. Thank you for order ${o.ref}, total ${m(o.total)}. You can follow it here: ${site.url}/track/${o.ref}\n\nCan I ask a few questions to confirm the details?`;
  return (
    <>
      <p>
        <Link className="link" href="/admin">
          Semua pesanan
        </Link>
      </p>
      <h1>{o.ref}</h1>
      <div className="two">
        <div>
          <div className="card">
            <h2>Pemesan</h2>
            <dl className="dl">
              <dt>Nama</dt>
              <dd>{o.name}</dd>
              <dt>Usaha</dt>
              <dd>{o.business || '-'}</dd>
              <dt>Kontak</dt>
              <dd>{o.contact}</dd>
              <dt>Negara</dt>
              <dd>{o.country || 'Nggak kebaca'}</dd>
              <dt>Masuk</dt>
              <dd>{when(o.created_at)}</dd>
              <dt>Catatan</dt>
              <dd style={{ whiteSpace: 'pre-wrap' }}>{o.notes || '-'}</dd>
            </dl>
            {o.country && currencyForCountry(o.country) !== o.currency && (
              <p className="warn" style={{ margin: '16px 0 0' }}>
                Orang ini buka dari {o.country}, tapi milih harga {o.currency}. Cek dulu sebelum setuju,
                karena harga tiap mata uang beda.
              </p>
            )}
            <p style={{ marginTop: 18 }}>
              {mail ? (
                <a
                  className="btn"
                  href={`mailto:${o.contact}?subject=${encodeURIComponent('Your order ' + o.ref)}&body=${encodeURIComponent(hi)}`}
                >
                  Balas lewat email
                </a>
              ) : digits.startsWith('0') ? (
                <span className="muted">Nomornya nggak pakai kode negara, jadi harus dichat manual.</span>
              ) : (
                <a className="btn" href={whatsappLink(digits, hi)} target="_blank" rel="noopener">
                  Balas di WhatsApp
                </a>
              )}
            </p>
          </div>
          <div className="card">
            <h2>Isi pesanan</h2>
            <ul className="sumlist">
              {o.lines.map((l) => (
                <li key={l.name}>
                  <span>{l.name}</span>
                  <span>{m(l.amount)}</span>
                </li>
              ))}
              {o.discount > 0 && (
                <li>
                  <span>
                    Kode {o.code} ({o.percent}%)
                  </span>
                  <span>-{m(o.discount)}</span>
                </li>
              )}
              <li>
                <b>Total</b>
                <b>{m(o.total)}</b>
              </li>
              <li>
                <span>DP</span>
                <span>{m(o.deposit)}</span>
              </li>
            </ul>
            <p className="muted">Sekitar {o.days} hari kerja</p>
          </div>
        </div>
        <StagePanel order={o} />
      </div>
    </>
  );
}
