import Link from 'next/link';
import { PreviewDemo } from '@/features/preview/PreviewDemo';
import { PixelIcon } from '@/features/pixels/PixelIcon';
import { Field } from '@/features/pixels/Field';
import { Footer } from '@/components/layout/Footer';
import { Faq } from '@/components/ui/Faq';
import { bases, feats } from '@/domain/catalog';
import { faqGroups } from '@/content/faq';
import { projects } from '@/content/projects';
import { money } from '@/domain/money';
import { getCurrency } from '@/server/region';
import { getPrices, getSettings } from '@/server/repositories/config';

const asks = [
  [
    '\u201cHow much is it, and where are you?\u201d',
    'You answer this in chat all day.',
    'one-page',
    'One page',
  ],
  [
    '\u201cDo you have a website I can look at?\u201d',
    'They compare you before they call.',
    'company-website',
    'Company website',
  ],
  [
    '\u201cAre you free on Saturday?\u201d',
    'You check a notebook, then reply.',
    'booking-website',
    'Booking website',
  ],
  [
    '\u201cWho is handling this job?\u201d',
    'Nobody in the shop is sure.',
    'internal-system',
    'Internal system',
  ],
];

export default async function Home() {
  const [currency, prices, settings] = await Promise.all([getCurrency(), getPrices(), getSettings()]);
  const startFrom = Math.min(...bases.map((b) => prices[b.id][currency]));
  const askText = encodeURIComponent(
    "Hi WeCodeUX, I want a website or app but I'm not sure which option fits. Here is what I have in mind: ",
  );
  const askHref = settings.whatsapp ? `https://wa.me/${settings.whatsapp}?text=${askText}` : '/contact';
  return (
    <>
      <div className="hero dark under-nav">
        <Field />
        <section className="wrap lead" aria-label="Introduction">
          <h1>
            Build your website or app. <b>See the price as you go.</b>
          </h1>
          <div>
            <p className="promo-pill">
              Start from {money(startFrom, currency)} <span>· up to 10% off selected programs</span>
            </p>
            <p>
              Custom websites and mobile apps — for your business, portfolio, event or anything you need.
              Choose a starting point, add what you need, and watch it take shape.
            </p>
            <div className="acts">
              <Link className="btn light" href="/order">
                Start an order
              </Link>
            </div>
          </div>
        </section>
        <nav aria-label="Starting points">
          <ul className="wrap kinds">
            {bases.map((b) => (
              <li key={b.id}>
                <Link href={`/services/${b.slug}`}>
                  <strong>{b.name}</strong>
                  <span>{b.text}</span>
                  <em>{money(prices[b.id][currency], currency)}</em>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="wrap more-ask">
          Something else in mind — a portfolio, an event page or a mobile app?{' '}
          <a href={askHref} target={settings.whatsapp ? '_blank' : undefined} rel={settings.whatsapp ? 'noopener' : undefined}>
            Tell me what you need
          </a>
        </p>
      </div>
      <main id="main">
        <section className="band">
          <div className="wrap">
            <PreviewDemo
              currency={currency}
              start={prices.company[currency]}
              parts={['photo', 'wa', 'book', 'pay', 'shop', 'lang'].map((id) => ({
                id,
                name: feats.find((f) => f.id === id)!.name,
                price: prices[id][currency],
              }))}
            />
          </div>
        </section>
        <section className="band mist">
          <div className="wrap">
            <div className="top2">
              <h2>
                What do your customers <b>keep asking?</b>
              </h2>
              <p className="big muted">
                Start from the question you&rsquo;re tired of answering. It points to the website you need.
              </p>
            </div>
            <ul className="ask">
              {asks.map(([q, a, to, name]) => (
                <li key={to}>
                  <Link href={`/services/${to}`}>
                    <strong>{q}</strong>
                    <span>{a}</span>
                    <em>{name}</em>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="band">
          <div className="wrap">
            <div className="top2">
              <h2>
                From order <b>to live</b>
              </h2>
              <p className="big muted">
                You see the work early, and you pay the rest only when it&rsquo;s ready.{' '}
                <Link className="link" href="/how-it-works">
                  Read every step
                </Link>
              </p>
            </div>
            <ol className="steps">
              {[
                ['Send your order', 'Free, and it takes a few minutes. You get an order number.'],
                [
                  'Agree on the details',
                  `We put the features, price and date in writing. Then you pay a ${settings.deposit}% deposit.`,
                ],
                ['Try a private link', 'Open the website on your own phone and tell us what to change.'],
                ['Go live', 'You pay the rest, and the website opens on your own domain.'],
              ].map(([t, d], i) => (
                <li key={t} style={{ '--n': i + 1 } as React.CSSProperties}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="band mist">
          <div className="wrap">
            <div className="top2">
              <h2>
                Projects <b>already built</b>
              </h2>
              <p className="big muted">
                Systems Rizqi, who runs WeCodeUX, has worked on.{' '}
                <Link className="link" href="/work">
                  See all the work
                </Link>
              </p>
            </div>
            <ul className="jobs">
              {projects.map((p, i) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`}>
                    <PixelIcon seed={p.seed} tone={i} />
                    <strong>{p.name}</strong>
                    <span>{p.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="band">
          <div className="wrap cols">
            <div>
              <h2>
                Before <b>you order</b>
              </h2>
              <p style={{ marginTop: 18 }}>
                <Link className="link" href="/questions">
                  All questions and answers
                </Link>
              </p>
            </div>
            <div>
              <Faq
                openFirst
                items={[
                  faqGroups[0].items[0],
                  faqGroups[1].items[1],
                  faqGroups[2].items[0],
                  faqGroups[2].items[1],
                ]}
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
