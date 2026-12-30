import Link from 'next/link';
import { Field } from '@/features/pixels/Field';
import { getSettings } from '@/server/repositories/config';

export async function Footer({ cta = true }: { cta?: boolean }) {
  const { instagram } = await getSettings();
  return (
    <footer className="dark foot">
      <Field />
      <div className="wrap">
        {cta && (
          <div className="cta">
            <h2>
              Put your website <b>together now</b>
            </h2>
            <div>
              <p className="big">Pick what you need and see the total. Sending the order is free.</p>
              <Link className="btn light" href="/order">
                Start an order
              </Link>
            </div>
          </div>
        )}
        <nav aria-label="Footer">
          <Link href="/services">Services</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/work">Work</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/questions">Questions</Link>
          <Link href="/track">Track order</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          {instagram && <a href={`https://www.instagram.com/${instagram}/`}>Instagram</a>}
        </nav>
        <p className="mega" aria-hidden="true">
          <span>We</span>Code<span>UX</span>
        </p>
      </div>
    </footer>
  );
}
