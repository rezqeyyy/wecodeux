import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { PageHead } from '@/components/layout/PageHead';
import { TrackForm } from '@/features/track/TrackForm';

export const metadata: Metadata = {
  title: 'Track your order',
  description:
    'Enter your WeCodeUX order code to see how far your website is: checking, payment, in progress or done. No account needed.',
};

export default function Track() {
  return (
    <>
      <PageHead
        title="Track"
        bold="your order"
        intro="No account needed. Your order code shows how far your website is."
      />
      <main id="main" className="band">
        <div className="wrap cols">
          <h2>
            Enter <b>your code</b>
          </h2>
          <div>
            <p className="big muted track-intro">
              You got it right after sending your order. It starts with WX. Can&rsquo;t find it? Send us a
              message, and we look it up for you.
            </p>
            <TrackForm />
          </div>
        </div>
      </main>
      <Footer cta={false} />
    </>
  );
}
