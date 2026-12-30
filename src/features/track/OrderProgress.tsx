import type { Settings } from '@/domain/catalog';
import { money } from '@/domain/money';
import { orderStages, whatsappLink, type Order } from '@/domain/order';
import { selectionFromLines, allFeatures } from '@/domain/quote';
import { Field } from '@/features/pixels/Field';
import { Preview } from '@/features/preview/Preview';
import { PaymentBox } from './PaymentBox';
import { StageList } from './StageList';

const longDate = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { dateStyle: 'long' });

type Props = { order: Order; settings: Settings };

/**
 * What a customer sees with their code. Anyone with the code can open this,
 * so it never shows the name, contact details or order notes.
 */
export function OrderProgress({ order, settings }: Props) {
  const amount = (value: number) => money(value, order.currency);
  const question = `Hi WeCodeUX, I have a question about order ${order.ref}.`;
  const stage = orderStages.find((s) => s === order.status) ?? 'checking';
  const selection = selectionFromLines(order.base, order.lines);
  const cancelled = order.status === 'cancelled';

  return (
    <>
      <section className="band">
        <div className="wrap split">
          {order.status === 'payment' ? (
            <PaymentBox order={order} settings={settings} />
          ) : (
            <div>
              <div className="shot">
                <Field />
                <Preview
                  base={selection.base}
                  feats={allFeatures(selection)}
                  pages={selection.pages}
                  label="A sample of the website you ordered."
                />
              </div>
              <p className="muted">A sample with the parts you ordered. Yours gets your own look.</p>
            </div>
          )}
          <div>
            <h2>
              {cancelled ? 'This order was ' : 'Where your order '}
              <b>{cancelled ? 'cancelled' : 'is now'}</b>
            </h2>
            {cancelled ? (
              <p className="big muted">Nothing more happens with it. You can always place a new one.</p>
            ) : (
              <StageList current={stage} />
            )}
            <p className="muted">Last change on {longDate(order.updated_at)}</p>
          </div>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap track-more">
          {order.public_note && (
            <div className="card">
              <h2>
                A message <b>from us</b>
              </h2>
              <p className="big note-text">{order.public_note}</p>
            </div>
          )}
          <div className="card">
            <h2>
              What you <b>ordered</b>
            </h2>
            <ul className="sumlist">
              {order.lines.map((line) => (
                <li key={line.name}>
                  <span>{line.name}</span>
                  <span>{amount(line.amount)}</span>
                </li>
              ))}
              {order.discount > 0 && (
                <li>
                  <span>Code, {order.percent}% off</span>
                  <span>-{amount(order.discount)}</span>
                </li>
              )}
              <li>
                <b>Total</b>
                <b>{amount(order.total)}</b>
              </li>
              <li>
                <span>Deposit before work starts</span>
                <span>{amount(order.deposit)}</span>
              </li>
              <li>
                <span>The rest, before going live</span>
                <span>{amount(order.total - order.deposit)}</span>
              </li>
            </ul>
            {settings.whatsapp && (
              <p>
                <a
                  className="link"
                  href={whatsappLink(settings.whatsapp, question)}
                  target="_blank"
                  rel="noopener"
                >
                  Ask about this order on WhatsApp
                </a>
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
