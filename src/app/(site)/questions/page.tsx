import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/layout/Footer';
import { PageHead } from '@/components/layout/PageHead';
import { Faq } from '@/components/ui/Faq';
import { faqGroups } from '@/content/faq';

export const metadata: Metadata = {
  title: 'Questions',
  description:
    'Answers about price, redeem codes, payment, working days, ownership and yearly costs of a WeCodeUX website.',
};

export default function Questions() {
  return (
    <>
      <PageHead
        title="Questions,"
        bold="answered"
        intro="What people usually want to know before they order. If yours isn't here, ask us."
      />
      <main id="main" className="band">
        <div className="wrap">
          {faqGroups.map((g) => (
            <section className="cols" key={g.title}>
              <h2>{g.title}</h2>
              <div>
                <Faq items={g.items} />
              </div>
            </section>
          ))}
          <p className="big" style={{ marginTop: 56 }}>
            Something else?{' '}
            <Link className="link" href="/contact">
              Contact us
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
