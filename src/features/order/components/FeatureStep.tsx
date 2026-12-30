import { feats, groups } from '@/domain/catalog';
import { allFeatures, getBase } from '@/domain/quote';
import type { OrderState } from '../use-order';
import { OptionRow } from './OptionRow';
import { PageCounter } from './PageCounter';

type Props = { order: OrderState; price: (id: string) => string };

export function FeatureStep({ order, price }: Props) {
  const included = getBase(order.selection.base).inc;
  const active = allFeatures(order.selection);

  return (
    <fieldset>
      <legend>
        Add <b>features</b>
      </legend>
      <PageCounter count={order.selection.pages} cost={price('page')} onChange={order.setPages} />
      {groups.map((group) => (
        <div key={group}>
          <p className="grp">{group}</p>
          {feats
            .filter((feature) => feature.group === group)
            .map((feature) => (
              <OptionRow
                key={feature.id}
                type="checkbox"
                title={feature.name}
                text={feature.text}
                cost={included.includes(feature.id) ? 'Included' : `+ ${price(feature.id)}`}
                included={included.includes(feature.id)}
                checked={active.includes(feature.id)}
                onChange={(on) => order.setFeature(feature.id, on)}
              />
            ))}
        </div>
      ))}
      <p className="toast" role="status">
        {order.notice}
      </p>
    </fieldset>
  );
}
