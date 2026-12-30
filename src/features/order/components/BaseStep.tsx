import Link from 'next/link';
import { bases } from '@/domain/catalog';
import type { OrderState } from '../use-order';
import { OptionRow } from './OptionRow';

type Props = { order: OrderState; price: (id: string) => string };

export function BaseStep({ order, price }: Props) {
  return (
    <fieldset>
      <legend>
        What do <b>you need?</b>
      </legend>
      {bases.map((base) => (
        <OptionRow
          key={base.id}
          type="radio"
          name="base"
          title={base.name}
          text={base.text}
          cost={price(base.id)}
          checked={order.selection.base === base.id}
          onChange={() => order.chooseBase(base.id)}
        />
      ))}
      <Link className="link" href="/services">
        Not sure? Compare the four
      </Link>
    </fieldset>
  );
}
