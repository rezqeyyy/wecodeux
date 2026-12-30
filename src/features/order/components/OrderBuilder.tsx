'use client';
import type { Currency, Prices, Settings } from '@/domain/catalog';
import { money } from '@/domain/money';
import type { Selection } from '@/domain/quote';
import { useOrder } from '../use-order';
import { BaseStep } from './BaseStep';
import { FeatureStep } from './FeatureStep';
import { OrderSent } from './OrderSent';
import { OrderStage } from './OrderStage';
import { SpeedStep } from './SpeedStep';
import { SubmitStep } from './SubmitStep';

type Props = {
  prices: Prices;
  settings: Settings;
  currency: Currency;
  initial: Selection;
  fromLink: boolean;
};

export function OrderBuilder(props: Props) {
  const { prices, currency } = props;
  const order = useOrder(props);
  const price = (id: string) => money(prices[id][currency], currency);

  if (order.result?.ok) return <OrderSent result={order.result} contact={order.contact.contact} />;

  return (
    <div className="build dark under-nav">
      <OrderStage order={order} currency={currency} />
      <form
        className="panel"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          order.send();
        }}
      >
        <BaseStep order={order} price={price} />
        <FeatureStep order={order} price={price} />
        <SpeedStep order={order} currency={currency} />
        <SubmitStep order={order} currency={currency} />
      </form>
    </div>
  );
}
