import type { Metadata } from 'next';
import Link from 'next/link';
import { PixelIcon } from '@/features/pixels/PixelIcon';
import { Footer } from '@/components/layout/Footer';
import { PageHead } from '@/components/layout/PageHead';
import { projects } from '@/content/projects';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Keeva, DeLISA, KarirFit and Real or AI: four systems worked on by Rizqi, who runs WeCodeUX, and what each one taught us.',
};

export default function Work() {
  return (
    <>
      <PageHead
        title="Hard data,"
        bold="clear screens"
        intro="Four systems Rizqi, who runs WeCodeUX, has worked on. Each one does something complicated and shows it simply."
      />
      <main id="main" className="band">
        <div className="wrap">
          <h2 className="vh">Projects</h2>
          <ul className="jobs">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`}>
                  <PixelIcon seed={p.seed} tone={i} />
                  <strong>{p.name}</strong>
                  <span>
                    <b>{p.kind}</b>
                    <br />
                    {p.short}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
