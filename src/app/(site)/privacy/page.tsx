import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/layout/Footer';
import { PageHead } from '@/components/layout/PageHead';

export const metadata: Metadata = {
  title: 'Privacy',
  description:
    'What WeCodeUX stores when you send an order, why, who can see it, and how to have it deleted.',
};

export default function Privacy() {
  return (
    <>
      <PageHead
        title="Your details,"
        bold="kept small"
        intro="We only ask for what we need to answer your order."
      />
      <main id="main" className="band">
        <div className="wrap cols">
          <h2>
            What <b>we store</b>
          </h2>
          <div className="rows">
            <div>
              <h3>When you send an order</h3>
              <p>
                Your name, WhatsApp number or email, business name, notes, what you ordered, and the country
                your connection comes from. We use it to answer you and to do the work.
              </p>
            </div>
            <div>
              <h3>When you pay</h3>
              <p>
                The receipt you upload, so we can match it with your payment. Only we can open it. Your order
                code doesn&rsquo;t show it.
              </p>
            </div>
            <div>
              <h3>On your own device</h3>
              <p>
                The currency you picked, the code of your last order, and an unfinished order so you can
                continue later. There are no advertising or tracking cookies.
              </p>
            </div>
            <div>
              <h3>Who can see it</h3>
              <p>
                Only us, and the companies that host this website and its database. Anyone who has your order
                code can see its progress, price and features, but not your name or contact details. We
                don&rsquo;t sell or share it.
              </p>
            </div>
            <div>
              <h3>Having it deleted</h3>
              <p>
                Send us your order number and ask.{' '}
                <Link className="link" href="/contact">
                  Contact us
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer cta={false} />
    </>
  );
}
