import type { CSSProperties } from 'react';
import type { Currency } from '@/domain/catalog';
import { moneyParts } from '@/domain/money';
import { allFeatures } from '@/domain/quote';
import { Field } from '@/features/pixels/Field';
import { Preview } from '@/features/preview/Preview';
import type { OrderState } from '../use-order';

/** Left side of the order page: the website taking shape, and its price. */
export function OrderStage({ order, currency }: { order: OrderState; currency: Currency }) {
  const { selection, contact, quote, focus } = order;
  const { symbol, digits } = moneyParts(quote.total, currency);
  // Rough width in em, so a long amount in rupiah gets a smaller size than a short one in ringgit.
  const width = digits.length * 0.62 + symbol.trim().length * 0.4;

  return (
    <div className="stage">
      <Field />
      <Preview
        base={selection.base}
        feats={allFeatures(selection)}
        pages={selection.pages}
        name={contact.business}
        focus={focus}
        label="A sample of the website in your order. Each feature you add appears on it."
      />
      <div className="total">
        <p className="num" style={{ '--n': width } as CSSProperties} aria-live="polite">
          <span className="vh">Total </span>
          <small>{symbol}</small>
          {digits}
        </p>
        <p>Ready in about {quote.days} working days</p>
      </div>
    </div>
  );
}
