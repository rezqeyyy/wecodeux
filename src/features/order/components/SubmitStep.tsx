import Link from 'next/link';
import type { Currency } from '@/domain/catalog';
import { contactLimits, type ContactField } from '@/domain/order';
import type { OrderState } from '../use-order';
import { OrderSummary } from './OrderSummary';
import { RedeemField } from './RedeemField';

const fields: { id: ContactField; label: string; autoComplete: string }[] = [
  { id: 'name', label: 'Your name', autoComplete: 'name' },
  { id: 'contact', label: 'WhatsApp number or email', autoComplete: 'tel' },
  { id: 'business', label: 'Business name (optional)', autoComplete: 'organization' },
];

type Props = { order: OrderState; currency: Currency };

export function SubmitStep({ order, currency }: Props) {
  const { contact, result, sending } = order;
  // Code problems are shown next to the code field instead.
  const failure = result && !result.ok && result.field !== 'code' ? result : null;

  return (
    <fieldset className="last">
      <legend>
        Your <b>order</b>
      </legend>
      <OrderSummary quote={order.quote} code={order.code} currency={currency} />
      <RedeemField order={order} />

      {fields.map(({ id, label, autoComplete }) => (
        <label className="f" htmlFor={id} key={id}>
          {label}
          <input
            id={id}
            value={contact[id]}
            maxLength={contactLimits[id]}
            autoComplete={autoComplete}
            onChange={(e) => order.setContactField(id, e.target.value)}
          />
        </label>
      ))}
      <label className="f" htmlFor="notes">
        Anything we should know? (optional)
        <textarea
          id="notes"
          value={contact.notes}
          maxLength={contactLimits.notes}
          onChange={(e) => order.setContactField('notes', e.target.value)}
        />
      </label>

      <button className="btn wide" disabled={sending}>
        {sending ? 'Sending' : 'Send the order'}
      </button>
      <p className="msg bad" role="alert">
        {failure?.error}{' '}
        {failure?.whatsapp && (
          <a className="link" href={failure.whatsapp} target="_blank" rel="noopener">
            Open WhatsApp
          </a>
        )}
      </p>
      <p className="muted fine">
        Sending is free. We use your details only to answer this order. <Link href="/privacy">Privacy</Link>
      </p>
    </fieldset>
  );
}
