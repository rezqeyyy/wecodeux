import Link from 'next/link';
import type { ReactNode } from 'react';
import { Field } from '@/features/pixels/Field';

type Props = { title: string; bold: ReactNode; intro: string; back?: { href: string; label: string } };

/** Violet top of every inner page: title and short intro. */
export function PageHead({ title, bold, intro, back }: Props) {
  return (
    <div className="dark phead under-nav">
      <Field />
      <section className="wrap in" aria-label="Introduction">
        <div>
          {back && (
            <Link className="crumb" href={back.href}>
              {back.label}
            </Link>
          )}
          <h1>
            {title} <b>{bold}</b>
          </h1>
        </div>
        <p>{intro}</p>
      </section>
    </div>
  );
}
