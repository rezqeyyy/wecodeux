import { money } from '@/domain/money';
import { orderStatuses, type Order, type OrderStatus } from '@/domain/order';
import { approveStage, rejectPayment, removeOrder, saveOrder } from '../actions/orders';
import { statusName, when } from '../labels';
import { ActionForm } from './ActionForm';
import { ConfirmButton } from './ConfirmButton';

const approveText: Partial<Record<OrderStatus, string>> = {
  checking: 'Pesanan oke, minta pembayaran',
  payment: 'ACC pembayaran, mulai kerjain',
  building: 'Tandain selesai',
};

function StageHint({ order }: { order: Order }) {
  const deposit = money(order.deposit, order.currency);
  if (order.status === 'payment') {
    return order.payment_claimed_at ? (
      <p className="warn">
        <b>Klien ngirim bukti bayar DP {deposit}</b> pada {when(order.payment_claimed_at)}. Cek dulu uangnya
        beneran masuk ke rekening, jangan cuma lihat bukti transfer.
      </p>
    ) : (
      <p className="muted stage-hint">Nunggu klien bayar DP {deposit}.</p>
    );
  }
  if (order.status === 'checking') {
    return <p className="muted stage-hint">Cek isi pesanannya, terus pastiin detailnya ke klien.</p>;
  }
  if (order.status === 'building') {
    const rest = money(order.total - order.deposit, order.currency);
    return <p className="muted stage-hint">Sebelum ditandain selesai, pastiin sisa {rest} udah dibayar.</p>;
  }
  return null;
}

function Receipt({ order }: { order: Order }) {
  const href = `/admin/orders/${order.ref}/receipt?v=${order.receipt_path?.split('/').pop()}`;
  const isPdf = order.receipt_path?.endsWith('.pdf');
  return (
    <a className="receipt-view" href={href} target="_blank" rel="noopener">
      {/* Private file behind the admin login, which next/image can't fetch. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {!isPdf && <img src={href} alt="" />}
      <span className="link">{isPdf ? 'Buka bukti bayar (PDF)' : 'Buka bukti bayar'}</span>
    </a>
  );
}

/** Right side of an order in the admin: approve the step, leave notes, or correct the status by hand. */
export function StagePanel({ order }: { order: Order }) {
  const approve = approveText[order.status];
  const orderRef = <input type="hidden" name="ref" value={order.ref} />;
  return (
    <div>
      <div className="card">
        <h2>
          Tahap: <span className={`st ${order.status}`}>{statusName[order.status]}</span>
        </h2>
        <StageHint order={order} />
        {order.receipt_path && <Receipt order={order} />}
        {approve && (
          <ActionForm key={order.status} action={approveStage} button={approve}>
            {orderRef}
            <input type="hidden" name="from" value={order.status} />
          </ActionForm>
        )}
        {order.payment_claimed_at && (
          <ActionForm action={rejectPayment} button="Uangnya belum masuk" quiet>
            {orderRef}
          </ActionForm>
        )}
      </div>
      <div className="card">
        <h2>Catatan dan koreksi</h2>
        <ActionForm key={order.updated_at} action={saveOrder} button="Simpan">
          {orderRef}
          <label className="f">
            Pesan buat klien (muncul di halaman ceknya)
            <textarea
              name="public_note"
              defaultValue={order.public_note}
              placeholder="Contoh: Link percobaan udah bisa dibuka di ..."
            />
          </label>
          <label className="f">
            Catatan buat admin (klien nggak bisa lihat)
            <textarea name="admin_note" defaultValue={order.admin_note} placeholder="Contoh: nunggu logo" />
          </label>
          <label className="f">
            Ubah tahap manual
            <select name="status" defaultValue={order.status}>
              {orderStatuses.map((status) => (
                <option key={status} value={status}>
                  {statusName[status]}
                </option>
              ))}
            </select>
          </label>
        </ActionForm>
        <form action={removeOrder}>
          {orderRef}
          <ConfirmButton ask={`Hapus pesanan ${order.ref}? Ini nggak bisa dibalikin.`}>
            Hapus pesanan ini
          </ConfirmButton>
        </form>
      </div>
    </div>
  );
}
