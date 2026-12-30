import type { Metadata } from 'next';
import { OrderBuilder } from '@/features/order/components/OrderBuilder';
import { Footer } from '@/components/layout/Footer';
import { cleanSelection } from '@/domain/quote';
import { getCurrency } from '@/server/region';
import { getPrices, getSettings } from '@/server/repositories/config';

export const metadata: Metadata = {
  title: 'Order',
  description:
    'Put your website together, watch it take shape and see the total. Redeem a code and send the order for free.',
};

export default async function Order({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[]; add?: string | string[] }>;
}) {
  const [{ type, add }, currency, prices, settings] = await Promise.all([
    searchParams,
    getCurrency(),
    getPrices(),
    getSettings(),
  ]);
  const initial = cleanSelection({ base: String(type ?? 'booking'), feats: String(add ?? '').split('.') });
  return (
    <>
      <main id="main">
        <h1 className="vh">Order your website</h1>
        <OrderBuilder
          key={`${type}-${add}`}
          prices={prices}
          settings={settings}
          currency={currency}
          initial={initial}
          fromLink={!!type}
        />
      </main>
      <Footer cta={false} />
    </>
  );
}
