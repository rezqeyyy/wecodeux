import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/layout/Footer';
import { PageHead } from '@/components/layout/PageHead';
import { getSettings } from '@/server/repositories/config';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Ask WeCodeUX a question on WhatsApp or Instagram, or send your website idea through the order form.',
};

export default async function Contact() {
  const settings = await getSettings();
  return (
    <>
      <PageHead
        title="Ask us"
        bold="anything"
        intro="A short message is enough: what your business does, and what you want the website to solve."
      />
      <main id="main" className="band">
        <div className="wrap cols">
          <h2>
            Ways to <b>reach us</b>
          </h2>
          <div className="rows">
            {settings.whatsapp && (
              <div>
                <h3>WhatsApp</h3>
                <p style={{ marginBottom: 14 }}>+{settings.whatsapp}</p>
                <a
                  className="btn"
                  href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent('Hi WeCodeUX, I have a question about a website.')}`}
                  target="_blank"
                  rel="noopener"
                >
                  Open WhatsApp
                </a>
              </div>
            )}
            {settings.instagram && (
              <div>
                <h3>Instagram</h3>
                <p>New designs and projects are posted here.</p>
                <a className="link" href={`https://www.instagram.com/${settings.instagram}/`}>
                  @{settings.instagram}
                </a>
              </div>
            )}
            <div>
              <h3>The order form</h3>
              <p style={{ marginBottom: 14 }}>
                Not sure what you need? Pick the closest option and write your question in the notes. We reply
                before anything is final.
              </p>
              <Link className="btn outline" href="/order">
                Open the order form
              </Link>
            </div>
            <div>
              <h3>Good things to mention</h3>
              <p>
                Your line of work, your city, a link to your current page or social media, and the date you
                need it.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer cta={false} />
    </>
  );
}
