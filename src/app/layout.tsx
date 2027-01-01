import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { site } from '@/content/site';
import '@/styles/index.css';

const outfit = localFont({
  src: '../../node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'WeCodeUX: websites & apps, see the price first', template: '%s | WeCodeUX' },
  description: site.description,
  alternates: { canonical: './' },
  openGraph: { type: 'website', siteName: site.name },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#0b0930' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={outfit.variable} data-scroll-behavior="smooth">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
