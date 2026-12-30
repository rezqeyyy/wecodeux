'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  ['/admin', 'Pesanan'],
  ['/admin/codes', 'Kode diskon'],
  ['/admin/prices', 'Harga'],
  ['/admin/settings', 'Pengaturan'],
];
export function AdminNav() {
  const p = usePathname();
  return links.map(([to, n]) => (
    <Link
      key={to}
      href={to}
      aria-current={p === to || (to === '/admin' && p.startsWith('/admin/orders')) ? 'page' : undefined}
    >
      {n}
    </Link>
  ));
}
