'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/work', label: 'Work' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/questions', label: 'Questions' },
  { href: '/track', label: 'Track order' },
];
const menuIcon = 'M0 0h20v3H0zM0 5.500h20v3H0zM0 11h20v3H0z';
const closeIcon =
  'M3 0h3v3H3zM6 3h3v3H6zM11 3h3v3h-3zM14 0h3v3h-3zM8.500 5.500h3v3h-3zM6 8h3v3H6zM11 8h3v3h-3zM3 11h3v3H3zM14 11h3v3h-3z';

/** Links in a row on wide screens, behind a button on narrow ones. */
export function MainNav() {
  const pathname = usePathname();
  // Remembering where the menu was opened closes it by itself after a page change.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenOn(null);
    };
    addEventListener('keydown', closeOnEscape);
    return () => removeEventListener('keydown', closeOnEscape);
  }, []);

  const current = (href: string) => {
    if (pathname === href) return 'page';
    return pathname.startsWith(`${href}/`) ? 'true' : undefined;
  };

  return (
    <>
      <button
        className="menu"
        type="button"
        aria-expanded={open}
        aria-controls="links"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        <svg viewBox="0 0 20 14" aria-hidden="true">
          <path fill="currentColor" d={open ? closeIcon : menuIcon} />
        </svg>
      </button>
      <div className={open ? 'links open' : 'links'} id="links">
        {links.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={current(href)}>
            {label}
          </Link>
        ))}
        <Link className="only-menu" href="/order" aria-current={current('/order')}>
          Start an order
        </Link>
      </div>
    </>
  );
}
