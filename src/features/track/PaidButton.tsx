'use client';
import { useState, useTransition } from 'react';
import { reportPayment } from './actions';

export function PaidButton({ orderRef }: { orderRef: string }) {
  const [error, setError] = useState('');
  const [sending, startSending] = useTransition();
  return (
    <>
      <button
        type="button"
        className="btn"
        disabled={sending}
        onClick={() =>
          startSending(async () => {
            const result = await reportPayment(orderRef);
            setError(result.error ?? '');
          })
        }
      >
        {sending ? 'Sending' : 'I’ve paid'}
      </button>
      {error && (
        <p className="msg bad" role="alert">
          {error}
        </p>
      )}
    </>
  );
}
