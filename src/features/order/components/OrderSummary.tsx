import type { Currency } from '@/domain/catalog';
import { money } from '@/domain/money';
import type { Quote } from '@/domain/quote';
import type { AppliedCode } from '../types';

type Props = { quote: Quote; code: AppliedCode | null; currency: Currency };

export function OrderSummary({ quote, code, currency }: Props) {
  return (
    <ul className="sum sumlist">
      {quote.lines.map((line) => (
        <li key={line.name}>
          <span>{line.name}</span>
          <span>{money(line.amount, currency)}</span>
        </li>
      ))}
      {code && (
        <li className="off">
          <span>
            Code {code.code}, {code.percent}% off
          </span>
          <span>-{money(quote.discount, currency)}</span>
        </li>
      )}
      <li className="all">
        <span>Total</span>
        <span>{money(quote.total, currency)}</span>
      </li>
    </ul>
  );
}
