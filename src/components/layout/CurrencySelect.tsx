'use client';
import { useTransition } from 'react';
import { currencies, type Currency } from '@/domain/catalog';
import { setCurrency } from '@/features/order/actions';

export function CurrencySelect({ value }: { value: Currency }) {
  const [saving, startSaving] = useTransition();
  return (
    <select
      className="cur"
      aria-label="Currency"
      value={value}
      disabled={saving}
      onChange={(event) => {
        const next = event.target.value as Currency;
        startSaving(() => setCurrency(next));
      }}
    >
      {currencies.map((currency) => (
        <option key={currency}>{currency}</option>
      ))}
    </select>
  );
}
