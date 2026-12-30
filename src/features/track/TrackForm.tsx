'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useSyncExternalStore, useTransition } from 'react';
import { normalizeRef } from '@/domain/order';
import { lastOrder } from './last-order';

const neverChanges = () => () => {};

export function TrackForm() {
  const router = useRouter();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [loading, startLoading] = useTransition();
  const remembered = useSyncExternalStore(neverChanges, lastOrder, () => null);

  return (
    <form
      className="track-form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const ref = normalizeRef(text);
        if (ref) startLoading(() => router.push(`/track/${ref}`));
        else setError('That doesn’t look like an order code. It looks like WX-7KQM4RTP.');
      }}
    >
      <label className="f" htmlFor="order-code">
        Order code
        <input
          id="order-code"
          value={text}
          maxLength={20}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          onChange={(event) => {
            setText(event.target.value);
            setError('');
          }}
        />
      </label>
      <button className="btn" disabled={loading}>
        {loading ? 'Looking' : 'Check progress'}
      </button>
      <p className="msg bad" role="alert">
        {error}
      </p>
      {remembered && (
        <p>
          Last order from this device:{' '}
          <Link className="link" href={`/track/${remembered}`}>
            {remembered}
          </Link>
        </p>
      )}
    </form>
  );
}
