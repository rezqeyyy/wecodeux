import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Field } from '@/features/pixels/Field';
import { Preview } from '@/features/preview/Preview';
import { Footer } from '@/components/layout/Footer';
import { PageHead } from '@/components/layout/PageHead';
import { Faq } from '@/components/ui/Faq';
import { bases, feats } from '@/domain/catalog';
import { serviceContent } from '@/content/services';
import { money } from '@/domain/money';
import { getCurrency } from '@/server/region';
import { getPrices, getSettings } from '@/server/repositories/config';

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return bases.find((b) => b.slug === slug);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const base = await find(props);
  return base
    ? {
        title: base.name,
        description: `${serviceContent[base.id].lead} See what is included, what to prepare and what it costs.`,
      }
    : {};
}

export default async function Service(props: Props) {
  const base = await find(props);
  if (!base) notFound();
  const content = serviceContent[base.id];
  const [currency, prices, settings] = await Promise.all([getCurrency(), getPrices(), getSettings()]);
  const add = content.addons.map((id) => feats.find((f) => f.id === id)!);
  const words = base.name.split(' ');
  const last = words.pop()!;
  return (
    <>
      <PageHead
        title={words.join(' ')}
        bold={last}
        intro={content.lead}
        back={{ href: '/services', label: 'All services' }}
      />
      <main id="main">
        <section className="band">
          <div className="wrap split">
            <div className="shot">
              <Field />
              <Preview base={base.id} feats={base.inc} label={`A sample of the ${base.name.toLowerCase()}`} />
            </div>
            <div>
              <h2>
                <b>{money(prices[base.id][currency], currency)}</b>
              </h2>
              <p className="big muted">
                Ready in about {base.days} working days. Includes {settings.revisions} rounds of changes and{' '}
                {settings.guarantee} days of free fixes.
              </p>
              <div className="acts">
                <Link className="btn" href={`/order?type=${base.id}`}>
                  Order this website
                </Link>
                <Link className="btn outline" href="/pricing">
                  See all prices
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="band mist">
          <div className="wrap cols">
            <h2>
              It fits <b>when</b>
            </h2>
            <ul className="fit">
              {content.fit.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </section>
        <section className="band">
          <div className="wrap">
            <div className="cols">
              <h2>
                What <b>you get</b>
              </h2>
              <div className="rows">
                {content.gets.map(([t, x]) => (
                  <div key={t}>
                    <h3>{t}</h3>
                    <p>{x}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="cols">
              <h2>
                What to <b>send us</b>
              </h2>
              <div>
                <p className="big muted" style={{ marginBottom: 20 }}>
                  The working days start once we have these. If something is missing, order anyway and we work
                  it out together.
                </p>
                <ul className="fit">
                  {content.bring.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="band mist">
          <div className="wrap cols">
            <div>
              <h2>
                Often <b>added</b>
              </h2>
              <p className="big muted" style={{ margin: '18px 0' }}>
                Features that go well with this one.
              </p>
              <Link className="btn" href={`/order?type=${base.id}&add=${content.addons.join('.')}`}>
                Order with all of these
              </Link>
            </div>
            <ul className="plist card">
              {add.map((f) => (
                <li key={f.id}>
                  <h3>{f.name}</h3>
                  <b>+ {money(prices[f.id][currency], currency)}</b>
                  <p>{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="band">
          <div className="wrap cols">
            <h2>
              Good <b>to know</b>
            </h2>
            <div>
              <Faq items={content.faq} openFirst />
              <div className="card nightcard" style={{ marginTop: 18 }}>
                <h3>Maybe not this one</h3>
                <p className="muted" style={{ margin: '6px 0 10px' }}>
                  {content.notFor.text}
                </p>
                <Link className="link" style={{ color: '#fff' }} href={`/services/${content.notFor.slug}`}>
                  {content.notFor.label}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
