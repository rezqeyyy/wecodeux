import type { Settings } from '@/domain/catalog';
import { money } from '@/domain/money';
import type { Order } from '@/domain/order';
import { ReceiptForm } from './ReceiptForm';

type Props = { order: Order; settings: Settings };

/** Only shown while an order waits for its deposit. */
export function PaymentBox({ order, settings }: Props) {
  const info = settings.paymentInfo[order.currency];

  return (
    <div className="card nightcard pay-box">
      <h2>
        Deposit <b>{money(order.deposit, order.currency)}</b>
      </h2>
      {order.payment_claimed_at ? (
        <>
          <p className="big">
            Thank you, we have your receipt. We&rsquo;re checking that the payment has arrived. Once we
            approve it, this page moves to In progress.
          </p>
          <details>
            <summary>Sent the wrong file?</summary>
            <ReceiptForm key={order.receipt_path} orderRef={order.ref} />
          </details>
        </>
      ) : (
        <>
          <p className="pay-info">
            {info || 'We send you the payment details ourselves. Please wait for our message before you pay.'}
          </p>
          <p>
            Write <b>{order.ref}</b> as the payment note, so we know it&rsquo;s yours.
          </p>
          <ReceiptForm orderRef={order.ref} />
        </>
      )}
    </div>
  );
}
