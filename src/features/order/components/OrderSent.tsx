import Link from 'next/link';
import { Field } from '@/features/pixels/Field';
import type { OrderResult } from '../types';
import { CopyButton } from './CopyButton';

type Props = { result: Extract<OrderResult, { ok: true }>; contact: string };

export function OrderSent({ result, contact }: Props) {
  return (
    <div className="dark under-nav">
      <Field />
      <div className="wrap order-sent" role="status">
        <h1>
          We got <b>your order</b>
        </h1>
        <div className="card">
          <p className="muted">Your order code</p>
          <div className="code-box">
            <p className="ref">{result.ref}</p>
            <CopyButton text={result.ref} />
          </div>
          <p className="next">
            Keep this code. It shows you how far your website is, without an account. The total is{' '}
            {result.total}, and you don&rsquo;t pay anything yet. We write to {contact} to confirm the
            details.
          </p>
          <div className="acts">
            <Link className="btn" href={`/track/${result.ref}`}>
              Check progress
            </Link>
            {result.whatsapp && (
              <a className="btn outline" href={result.whatsapp} target="_blank" rel="noopener">
                Open it in WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
