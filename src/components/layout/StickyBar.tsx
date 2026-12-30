'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Stays at the top while scrolling. See-through over the violet top of a page, solid after that. */
export function StickyBar({ children }: { children: ReactNode }) {
  const pageTop = useRef<HTMLSpanElement>(null);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setAtTop(entry.isIntersecting));
    observer.observe(pageTop.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <span ref={pageTop} className="page-top" aria-hidden="true" />
      <header className={atTop ? 'site-head' : 'site-head solid'}>{children}</header>
    </>
  );
}
