import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PixelIcon } from '@/features/pixels/PixelIcon';
import { Footer } from '@/components/layout/Footer';
import { PageHead } from '@/components/layout/PageHead';
import { projects } from '@/content/projects';

type Props = { params: Promise<{ slug: string }> };
const index = async ({ params }: Props) => {
  const { slug } = await params;
  return projects.findIndex((p) => p.slug === slug);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = projects[await index(props)];
  return p ? { title: `${p.name}, ${p.kind.toLowerCase()}`, description: p.answer } : {};
}

export default async function Project(props: Props) {
  const i = await index(props);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  return (
    <>
      <PageHead
        title={p.kind + ':'}
        bold={p.name}
        intro={p.short}
        back={{ href: '/work', label: 'All work' }}
      />
      <main id="main">
        <section className="band">
          <div className="wrap split flip">
            <div style={{ maxWidth: 420 }}>
              <PixelIcon seed={p.seed} tone={i} />
            </div>
            <div>
              <h2>
                The <b>problem</b>
              </h2>
              <p className="big">{p.problem}</p>
              <p className="big">{p.answer}</p>
            </div>
          </div>
        </section>
        <section className="band mist">
          <div className="wrap cols">
            <h2>
              How it&rsquo;s <b>put together</b>
            </h2>
            <div className="rows">
              {p.parts.map(([t, x]) => (
                <div key={t}>
                  <h3>{t}</h3>
                  <p>{x}</p>
                </div>
              ))}
              {p.links.length > 0 && (
                <div>
                  <h3>Look inside</h3>
                  {p.links.map(([t, u]) => (
                    <a key={u} className="link" style={{ marginRight: 24 }} href={u}>
                      {t} on GitHub
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
        <section className="band">
          <div className="wrap cols">
            <h2>
              What it means <b>for yours</b>
            </h2>
            <div>
              <p className="big">{p.lesson}</p>
              <p style={{ marginTop: 26 }}>
                <Link className="btn outline" href={`/work/${next.slug}`}>
                  Next project: {next.name}
                </Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
