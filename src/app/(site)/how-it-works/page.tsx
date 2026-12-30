import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/layout/Footer';
import { PageHead } from '@/components/layout/PageHead';
import { payMethods } from '@/domain/catalog';
import { getCurrency } from '@/server/region';
import { getSettings } from '@/server/repositories/config';

export const metadata: Metadata = {
  title: 'How it works',
  description:
    'What happens after you send an order, what you do, what we do, when you pay, and what we promise once the website is live.',
};

export default async function How() {
  const [currency, settings] = await Promise.all([getCurrency(), getSettings()]);
  const steps = [
    [
      'Order',
      'Pick a starting point and the features you want. Leave your name and a way to reach you.',
      'We read it, check that the features fit together, and write back to confirm.',
    ],
    [
      'Agree',
      `You read the summary. If it\u2019s right, you pay the ${settings.deposit}% deposit.`,
      'We put the features, the total and the date in writing, so neither side has to remember.',
    ],
    [
      'Collect',
      'You send your logo, photos, prices and texts.',
      'We tell you what\u2019s missing. The working days start when everything is here.',
    ],
    [
      'Build and try',
      `You open a private link on your phone and list what should change. You have ${settings.revisions} rounds.`,
      'We build, share the link early, and work through your list.',
    ],
    [
      'Go live',
      `You pay the remaining ${100 - settings.deposit}%.`,
      'We connect your domain, hand over the code, and show you how to use it.',
    ],
  ];
  return (
    <>
      <PageHead
        title="Five steps,"
        bold="no surprises"
        intro="What you do, what we do, and when money changes hands."
      />
      <main id="main">
        <section className="band">
          <div className="wrap">
            <h2 className="vh">The steps</h2>
            <ol className="stage4">
              {steps.map(([t, you, we], i) => (
                <li key={t} style={{ '--n': i + 1 } as React.CSSProperties}>
                  <div>
                    <span className="mark" style={{ maxWidth: 88 }} />
                    <h3>{t}</h3>
                  </div>
                  <p>
                    <b>You</b>
                    {you}
                  </p>
                  <p>
                    <b>We</b>
                    {we}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="band mist">
          <div className="wrap">
            <div className="top2">
              <h2>
                When <b>you pay</b>
              </h2>
              <p className="big muted">
                By {payMethods[currency]}. We send the payment details with the written summary, never before
                it.
              </p>
            </div>
            <div className="pay">
              <div style={{ '--w': settings.deposit } as React.CSSProperties}>
                <p>Deposit, before work starts</p>
                <strong>{settings.deposit}%</strong>
              </div>
              <div style={{ '--w': 100 - settings.deposit } as React.CSSProperties}>
                <p>The rest, when the website is ready to go live</p>
                <strong>{100 - settings.deposit}%</strong>
              </div>
            </div>
          </div>
        </section>
        <section className="band">
          <div className="wrap cols">
            <h2>
              What we <b>promise</b>
            </h2>
            <div className="rows">
              <div>
                <h3>{settings.guarantee} days of free fixes</h3>
                <p>
                  If something we built stops working in the first {settings.guarantee} days after going live,
                  we repair it at no cost.
                </p>
              </div>
              <div>
                <h3>It works on a phone first</h3>
                <p>
                  We design for the small screen, then make it larger. You check it on your own phone before
                  anyone else sees it.
                </p>
              </div>
              <div>
                <h3>It&rsquo;s yours</h3>
                <p>
                  The domain is in your name from the first day. The code is handed over with the last
                  payment.
                </p>
              </div>
              <div>
                <h3>No silent changes to the price</h3>
                <p>New wishes are welcome. We tell you what they cost, and only start after you say yes.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="band mist">
          <div className="wrap cols">
            <h2>
              If plans <b>change</b>
            </h2>
            <div className="rows">
              <div>
                <h3>Your material arrives late</h3>
                <p>The finish date moves by the same number of days. The price stays the same.</p>
              </div>
              <div>
                <h3>We are late</h3>
                <p>We tell you as soon as we know, with a new date.</p>
              </div>
              <div>
                <h3>You want to stop</h3>
                <p>
                  Before work starts, you get the deposit back. After that, we agree on a fair part of it for
                  the work already done.{' '}
                  <Link className="link" href="/contact">
                    Talk to us
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
