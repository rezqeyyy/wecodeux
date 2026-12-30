import type { Metadata } from 'next';
import Link from 'next/link';
import { Logo } from '@/components/layout/Logo';
import { Field } from '@/features/pixels/Field';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main id="main" className="hero dark">
      <Field />
      <div className="wrap nav">
        <Logo />
      </div>
      <div className="wrap" style={{ marginBlock: 'auto', paddingBlock: 48 }}>
        <h1>
          This page never <b>came into focus</b>
        </h1>
        <p className="big" style={{ margin: '22px 0 26px', maxWidth: '40ch' }}>
          The address may be old or mistyped. These two work.
        </p>
        <div className="acts">
          <Link className="btn light" href="/">
            Go to the home page
          </Link>
          <Link className="btn outline" href="/services">
            See the services
          </Link>
        </div>
      </div>
    </main>
  );
}
