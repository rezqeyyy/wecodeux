'use client';
import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import { resolveElement } from '@/features/pixels/dissolve';
import { cards } from './parts';
import { useFitPage } from './use-fit-page';

type PartProps = {
  id: string;
  as?: 'div' | 'i' | 'span';
  className?: string;
  /** False during the first render, so parts that were already there don't animate. */
  animate: RefObject<boolean>;
  children?: ReactNode;
};

/** A piece of the sample page that comes out of the pixels when it is added. */
function Part({ id, as: Tag = 'div', className, animate, children }: PartProps) {
  const element = useRef<HTMLElement>(null);
  useEffect(() => {
    if (animate.current && element.current) resolveElement(element.current);
  }, [animate]);
  return (
    <Tag ref={element as never} data-part={id} className={className}>
      {children}
    </Tag>
  );
}

const buttonText: Record<string, string> = { booking: 'Book a time', system: 'Add a job' };

type Props = {
  base: string;
  feats: string[];
  pages?: number;
  /** Business name, shown on the page as the visitor types it. */
  name?: string;
  /** The part to keep in view when the page gets long. */
  focus?: string;
  label: string;
};

/** A small sample of the website being ordered. */
export function Preview({ base, feats, pages = 0, name = '', focus = 'core', label }: Props) {
  const { windowRef, pageRef } = useFitPage(focus);
  const opening = useRef<HTMLDivElement>(null);
  const animate = useRef(false);
  const previousBase = useRef(base);

  useEffect(() => {
    animate.current = true;
    return () => {
      animate.current = false;
    };
  }, []);
  useEffect(() => {
    if (previousBase.current === base) return;
    previousBase.current = base;
    resolveElement(opening.current!);
  }, [base]);

  const has = (id: string) => feats.includes(id);
  const business = name.trim() || 'Your business';
  const hasPages = base === 'company' || base === 'booking';

  return (
    <div className="win" ref={windowRef} role="img" aria-label={label}>
      <div className="page" ref={pageRef}>
        <div className="pn">
          <b>{business}</b>
          {hasPages && <span>Services</span>}
          {hasPages && <span>About</span>}
          {pages > 0 && <span>{pages === 1 ? 'New page' : `+ ${pages} pages`}</span>}
          {has('lang') && (
            <Part id="lang" as="i" animate={animate}>
              EN | BM
            </Part>
          )}
          {has('login') && (
            <Part id="login" as="i" animate={animate}>
              Log in
            </Part>
          )}
        </div>

        <div className="ph" ref={opening} data-part="core">
          <div className="headline">
            <strong>{base === 'system' ? 'Good morning, team' : business}</strong>
            {has('cms') && <Part id="cms" as="span" className="ed" animate={animate} />}
          </div>
          <div className="tx">
            {has('copy') ? (
              'A clear line about what you do, who it is for and how to reach you, written by us.'
            ) : (
              <>
                <span className="bar" />
                <span className="bar" style={{ width: '72%' }} />
              </>
            )}
          </div>
          <span className="pb">{buttonText[base] ?? 'WhatsApp us'}</span>
        </div>

        <div className="pg">
          {hasPages && (
            <div className="pc w">
              <div className="sv">
                {['Service one', 'Service two', 'Service three'].map((service) => (
                  <div key={service}>
                    {service}
                    <span className="bar" />
                  </div>
                ))}
              </div>
            </div>
          )}
          {cards
            .filter((card) => has(card.id))
            .map((card) => (
              <Part key={card.id} id={card.id} className={`pc ${card.className ?? ''}`} animate={animate}>
                <div className="t">{card.title}</div>
                {card.draw(business)}
              </Part>
            ))}
          {base === 'onepage' && (
            <div className="pc w">
              <div className="map" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
