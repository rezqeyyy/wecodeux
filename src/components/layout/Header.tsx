import Link from 'next/link';
import { getCurrency } from '@/server/region';
import { CurrencySelect } from './CurrencySelect';
import { Logo } from './Logo';
import { MainNav } from './MainNav';
import { StickyBar } from './StickyBar';

/** Rendered once in the site layout, so it stays in place on every page. */
export async function Header() {
  return (
    <StickyBar>
      <nav className="wrap nav" aria-label="Main">
        <Logo />
        <MainNav />
        <CurrencySelect value={await getCurrency()} />
        <Link className="btn light" href="/order">
          Start an order
        </Link>
      </nav>
    </StickyBar>
  );
}
