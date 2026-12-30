import type { Metadata } from 'next';
import Link from 'next/link';
import { Field } from '@/features/pixels/Field';
import { Preview } from '@/features/preview/Preview';
import { Footer } from '@/components/layout/Footer';
import { PageHead } from '@/components/layout/PageHead';
import { bases } from '@/domain/catalog';
import { serviceContent } from '@/content/services';
import { money } from '@/domain/money';
import { getCurrency } from '@/server/region';
import { getPrices } from '@/server/repositories/config';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Compare the four starting points: one page, company website, booking website and internal system, with what each one includes and costs.',
};

export default async function Services() {
  const [currency, prices] = await Promise.all([getCurrency(), getPrices()]);
  return (
    <>
      <PageHead
        title="Four places"
        bold="to start"
        intro="Every order begins with one of these. Features can be added to any of them, now or later."
      />
      <main id="main" className="band">
        <div className="wrap">
          {bases.map((b) => (
            <article className="svc" key={b.id}>
              <div>
                <h2>{b.name}</h2>
                <p className="big muted">{serviceContent[b.id].lead}</p>
                <p className="from">
                  <b>{money(prices[b.id][currency], currency)}</b>, about {b.days} working days
                </p>
                <div className="acts">
                  <Link className="btn" href={`/services/${b.slug}`}>
                    What&rsquo;s in it<span className="vh">: {b.name}</span>
                  </Link>
                  <Link className="btn outline" href={`/order?type=${b.id}`}>
                    Order this<span className="vh">: {b.name}</span>
                  </Link>
                </div>
              </div>
              <div className="shot">
                <Field />
                <Preview base={b.id} feats={b.inc} label={`A sample of the ${b.name.toLowerCase()}`} />
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
