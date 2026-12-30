import type { Currency } from '@/domain/catalog';
import { money } from '@/domain/money';
import type { OrderState } from '../use-order';
import { OptionRow } from './OptionRow';

export function SpeedStep({ order, currency }: { order: OrderState; currency: Currency }) {
  const { quote, selection } = order;
  return (
    <fieldset>
      <legend>
        When do you <b>need it?</b>
      </legend>
      <OptionRow
        type="radio"
        name="speed"
        title="Normal"
        cost="No extra"
        text={`About ${quote.normalDays} working days.`}
        checked={!selection.rush}
        onChange={() => order.setRush(false)}
      />
      <OptionRow
        type="radio"
        name="speed"
        title="Rush"
        cost={`+ ${money(quote.rushCost, currency)}`}
        text={`About ${quote.rushDays} working days. Your order goes first.`}
        checked={selection.rush}
        onChange={() => order.setRush(true)}
      />
    </fieldset>
  );
}
