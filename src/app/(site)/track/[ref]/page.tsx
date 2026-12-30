import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { PageHead } from '@/components/layout/PageHead';
import { normalizeRef, type Order } from '@/domain/order';
import { OrderProgress } from '@/features/track/OrderProgress';
import { TrackForm } from '@/features/track/TrackForm';
import { isRateLimited } from '@/server/rate-limit';
import { getSettings } from '@/server/repositories/config';
import { getOrder } from '@/server/repositories/orders';

export const metadata: Metadata = { title: 'Your order', robots: { index: false } };

type Lookup = { order: Order } | { problem: string };

async function lookUp(raw: string): Promise<Lookup> {
  if (await isRateLimited('track', { max: 40, minutes: 10 })) {
    return { problem: 'Too many tries. Wait ten minutes, then try again.' };
  }
  const ref = normalizeRef(decodeURIComponent(raw));
  try {
    const order = ref ? await getOrder(ref) : null;
    return order ? { order } : { problem: 'We can’t find an order with this code. Check it and try again.' };
  } catch (error) {
    console.error('Looking up an order failed', error);
    return { problem: 'We can’t look up orders right now. Try again in a moment.' };
  }
}

export default async function TrackOrder({ params }: { params: Promise<{ ref: string }> }) {
  const [result, settings] = await Promise.all([lookUp((await params).ref), getSettings()]);
  const back = { href: '/track', label: 'Enter another code' };

  if ('problem' in result) {
    return (
      <>
        <PageHead title="No order" bold="found" intro={result.problem} back={back} />
        <main id="main" className="band">
          <div className="wrap cols">
            <h2>
              Try <b>again</b>
            </h2>
            <TrackForm />
          </div>
        </main>
        <Footer cta={false} />
      </>
    );
  }
  return (
    <>
      <PageHead
        title="Order"
        bold={<span className="one-line">{result.order.ref}</span>}
        intro="Save this page or keep the code. It works on any device, without an account."
        back={back}
      />
      <main id="main">
        <OrderProgress order={result.order} settings={settings} />
      </main>
      <Footer cta={false} />
    </>
  );
}
