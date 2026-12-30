import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/layout/Footer';
import { PageHead } from '@/components/layout/PageHead';
import { bases, feats, groups, payMethods } from '@/domain/catalog';
import { examples } from '@/content/examples';
import { money } from '@/domain/money';
import { cleanSelection, makeQuote } from '@/domain/quote';
import { getCurrency } from '@/server/region';
import { getPrices, getSettings } from '@/server/repositories/config';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'The full WeCodeUX price list in ringgit, rupiah or US dollars: four websites, every feature, extra pages and rush delivery.',
};

export default async function Pricing() {
  const [currency, prices, settings] = await Promise.all([getCurrency(), getPrices(), getSettings()]);
  const m = (n: number) => money(n, currency);
  return (
    <>
      <PageHead
        title="Every price,"
        bold="on one page"
        intro={`Shown in ${currency === 'MYR' ? 'Malaysian ringgit' : currency === 'IDR' ? 'Indonesian rupiah' : 'US dollars'}, based on where you are. You can switch the currency at the top.`}
      />
      <main id="main">
        <section className="band">
          <div className="wrap">
            <h2 style={{ marginBottom: 32 }}>
              Start <b>with one</b>
            </h2>
            <div className="price-top">
              {bases.map((b) => (
                <Link key={b.id} href={`/services/${b.slug}`}>
                  <h3>{b.name}</h3>
                  <p className="muted">{b.text}</p>
                  <strong>{m(prices[b.id][currency])}</strong>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className="band mist">
          <div className="wrap">
            <div className="top2">
              <h2>
                Then <b>add features</b>
              </h2>
              <p className="big muted">One payment for each. There is no monthly fee for features.</p>
            </div>
            {groups.map((g) => (
              <div className="cols" style={{ marginTop: 14 }} key={g}>
                <h3 style={{ fontSize: '1.5rem', paddingTop: 22 }}>{g}</h3>
                <ul className="plist card">
                  {g === groups[0] && (
                    <li>
                      <h3>Extra page</h3>
                      <b>{m(prices.page[currency])} each</b>
                      <p>For more services, branches or articles.</p>
                    </li>
                  )}
                  {feats
                    .filter((f) => f.group === g)
                    .map((f) => (
                      <li key={f.id}>
                        <h3>{f.name}</h3>
                        <b>{m(prices[f.id][currency])}</b>
                        <p>{f.text}</p>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <section className="band">
          <div className="wrap">
            <div className="top2">
              <h2>
                What it <b>adds up to</b>
              </h2>
              <p className="big muted">Three example orders, to give you an idea of real totals.</p>
            </div>
            <div className="ex">
              {examples.map((e) => {
                const p = cleanSelection(e);
                const q = makeQuote({ selection: p, currency, prices, settings });
                return (
                  <article className="card" key={e.who} style={{ display: 'flex', flexDirection: 'column' }}>
                    <h3>{e.who}</h3>
                    <p className="muted">{e.text}</p>
                    <ul className="sumlist">
                      {q.lines.map((l) => (
                        <li key={l.name}>
                          <span>{l.name}</span>
                          <span>{m(l.amount)}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="tot" style={{ marginTop: 'auto', paddingTop: 18 }}>
                      {m(q.total)}
                    </p>
                    <p>
                      <Link className="link" href={`/order?type=${p.base}&add=${p.feats.join('.')}`}>
                        Start from this<span className="vh">: {e.who}</span>
                      </Link>
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section className="band mist">
          <div className="wrap cols">
            <h2>
              The <b>small print</b>
            </h2>
            <div className="rows">
              <div>
                <h3>Deposit</h3>
                <p>
                  {settings.deposit}% before work starts and {100 - settings.deposit}% when the website is
                  ready to go live. You can pay by {payMethods[currency]}.
                </p>
              </div>
              <div>
                <h3>Redeem codes</h3>
                <p>
                  If you have a code from us, enter it at the end of the order form. The discount comes off
                  the whole order, one code at a time.
                </p>
              </div>
              <div>
                <h3>Rush delivery</h3>
                <p>
                  Adds {settings.rush}% to the order and moves it to the front, for about a third less
                  waiting.
                </p>
              </div>
              <div>
                <h3>Domain and hosting</h3>
                <p>
                  Paid yearly, straight to the provider and in your name. We tell you the amount before you
                  agree to anything.
                </p>
              </div>
              <div>
                <h3>Payment company fees</h3>
                <p>
                  If you take payments online, the payment company keeps its own cut of each sale. That money
                  doesn&rsquo;t go to us.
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
