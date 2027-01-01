import type { ReactNode } from 'react';
import { Header } from '@/components/layout/Header';
import { Curtain } from '@/features/pixels/Curtain';
import { site } from '@/content/site';

const ld = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  description: site.description,
};

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="promobar">Up to 10% off on selected features — see the full pricelist below</div>
      <Header />
      {children}
      <Curtain />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
