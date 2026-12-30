import Link from 'next/link';
import { requireAdmin } from '@/server/auth';
import { currencies, currencyForCountry, priceNames } from '@/domain/catalog';
import { statusName, when } from '@/features/admin/labels';
import { money } from '@/domain/money';
import { hasDatabase } from '@/server/supabase';
import { isSchemaCurrent, listOrders } from '@/server/repositories/orders';
import { orderStatuses, type Order, type OrderStatus } from '@/domain/order';

const needsApproval = (order: Order) => order.status === 'payment' && !!order.payment_claimed_at;

export default async function Orders({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin();
  const [{ status }, all, isCurrent] = await Promise.all([
    searchParams,
    hasDatabase ? listOrders() : [],
    hasDatabase ? isSchemaCurrent() : true,
  ]);
  const pick = orderStatuses.includes(status as OrderStatus) ? (status as OrderStatus) : null;
  const list = pick ? all.filter((o) => o.status === pick) : all;
  const building = all.filter((o) => o.status === 'building');
  const done = all.filter((o) => o.status === 'done');
  // Adds up one amount per currency, so MYR and IDR never land in the same total.
  const sumBy = (orders: Order[], pick: (o: Order) => number) => {
    const parts = currencies
      .map((c) => [c, orders.filter((o) => o.currency === c).reduce((a, o) => a + pick(o), 0)] as const)
      .filter(([, total]) => total > 0);
    return parts.length ? (
      parts.map(([c, total]) => <strong key={c}>{money(total, c)}</strong>)
    ) : (
      <strong>0</strong>
    );
  };
  return (
    <>
      <h1>Pesanan</h1>
      {!isCurrent && (
        <p className="warn">
          <b>Database masih versi lama.</b> Jalanin ulang isi supabase/schema.sql di SQL Editor Supabase. Data
          lama tetap ada.
        </p>
      )}
      <div className="stats">
        <div className="card">
          <span className="muted">Perlu dicek</span>
          <strong>{all.filter((o) => o.status === 'checking').length}</strong>
        </div>
        <div className="card">
          <span className="muted">Pembayaran nunggu ACC</span>
          <strong>{all.filter(needsApproval).length}</strong>
        </div>
        <div className="card">
          <span className="muted">Lagi dikerjain</span>
          <strong>{all.filter((o) => o.status === 'building').length}</strong>
        </div>
        <div className="card">
          <span className="muted">DP udah masuk (lagi dikerjain)</span>
          {sumBy(building, (o) => o.deposit)}
        </div>
        <div className="card">
          <span className="muted">Udah lunas (selesai)</span>
          {sumBy(done, (o) => o.total)}
        </div>
      </div>
      <div className="card">
        <div className="tabs">
          <Link href="/admin" aria-current={!pick ? 'page' : undefined}>
            Semua ({all.length})
          </Link>
          {orderStatuses.map((s) => (
            <Link key={s} href={`/admin?status=${s}`} aria-current={pick === s ? 'page' : undefined}>
              {statusName[s]} ({all.filter((o) => o.status === s).length})
            </Link>
          ))}
        </div>
        {list.length ? (
          <div className="scroll" tabIndex={0} role="region" aria-label="Daftar pesanan">
            <table>
              <thead>
                <tr>
                  <th>Nomor</th>
                  <th>Nama</th>
                  <th>Pesanan</th>
                  <th>Total</th>
                  <th>Negara</th>
                  <th>Masuk</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {list.map((o) => (
                  <tr key={o.ref}>
                    <td>
                      <Link href={`/admin/orders/${o.ref}`}>{o.ref}</Link>
                    </td>
                    <td>
                      {o.name}
                      {o.business && (
                        <>
                          <br />
                          <span className="muted">{o.business}</span>
                        </>
                      )}
                    </td>
                    <td>
                      {priceNames[o.base] ?? o.base}
                      {o.lines.length > 1 && ` + ${o.lines.length - 1}`}
                    </td>
                    <td>{money(o.total, o.currency)}</td>
                    <td>
                      {o.country || '?'}
                      {o.country && currencyForCountry(o.country) !== o.currency && ' (mata uang beda)'}
                    </td>
                    <td>{when(o.created_at)}</td>
                    <td>
                      <span className={'st ' + o.status}>{statusName[o.status] ?? o.status}</span>
                      {needsApproval(o) && <b className="claim">Bilang udah bayar</b>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="muted">
            {all.length
              ? 'Nggak ada pesanan dengan status ini.'
              : 'Belum ada pesanan. Pesanan dari halaman Order bakal muncul di sini.'}
          </p>
        )}
      </div>
    </>
  );
}
