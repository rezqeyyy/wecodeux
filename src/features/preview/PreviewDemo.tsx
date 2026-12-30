'use client';
import Link from 'next/link';
import { useState } from 'react';
import type { Currency } from '@/domain/catalog';
import { money } from '@/domain/money';
import { Field } from '@/features/pixels/Field';
import { Preview } from './Preview';

/** Home page taste of the order form. */
export function PreviewDemo({
  parts,
  start,
  currency,
}: {
  parts: { id: string; name: string; price: number }[];
  start: number;
  currency: Currency;
}) {
  const [on, setOn] = useState(['photo']);
  const [focus, setFocus] = useState('core');
  const total = start + parts.reduce((a, p) => a + (on.includes(p.id) ? p.price : 0), 0);
  const toggle = (id: string) => {
    const adding = !on.includes(id);
    setOn(adding ? [...on, id] : on.filter((x) => x !== id));
    setFocus(adding ? id : 'core');
  };
  return (
    <div className="split">
      <div className="shot">
        <Field />
        <Preview
          base="company"
          feats={on}
          focus={focus}
          label="A sample company website with the features you switched on"
        />
      </div>
      <div>
        <h2>
          Try it <b>right here</b>
        </h2>
        <p className="big muted">
          Switch something on. The page changes, and so does the price of this company website.
        </p>
        <div className="chips">
          {parts.map((p) => (
            <button key={p.id} type="button" aria-pressed={on.includes(p.id)} onClick={() => toggle(p.id)}>
              {p.name}
            </button>
          ))}
        </div>
        <p className="demo-total" aria-live="polite">
          {money(total, currency)}
        </p>
        <div className="acts">
          <Link className="btn" href={`/order?type=company&add=${on.join('.')}`}>
            Continue with this
          </Link>
        </div>
      </div>
    </div>
  );
}
