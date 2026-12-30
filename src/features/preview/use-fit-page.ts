'use client';
import { useEffect, useLayoutEffect, useRef } from 'react';

const PAGE_WIDTH = 720;
const SMALL_SCREEN = 900;
const MIN_ZOOM = 0.74;

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

function offsetWithin(element: HTMLElement, parent: HTMLElement) {
  let top = 0;
  for (let e: HTMLElement | null = element; e && e !== parent; e = e.offsetParent as HTMLElement)
    top += e.offsetTop;
  return top;
}

/**
 * The sample page is always 720px wide and gets scaled to its window. When it grows too long,
 * it zooms out a little, then scrolls to the part named by `focus` (its data-part).
 */
export function useFitPage(focus: string) {
  const windowRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  function fit() {
    const frame = windowRef.current;
    const page = pageRef.current;
    if (!frame || !page) return;

    const { clientWidth: width, clientHeight: height } = frame;
    const full = width / PAGE_WIDTH;
    page.style.minHeight = `${height / full}px`;

    const smallest = innerWidth <= SMALL_SCREEN ? full : full * MIN_ZOOM;
    const scale = Math.max(Math.min(full, height / page.offsetHeight), smallest);
    const hidden = page.offsetHeight * scale - height;

    const part = page.querySelector<HTMLElement>(`[data-part="${focus}"]`);
    const middle = part ? (offsetWithin(part, page) + part.offsetHeight / 2) * scale : 0;
    const scroll = Math.max(0, Math.min(hidden, middle - height / 2));
    page.style.transform = `translate(${(width - PAGE_WIDTH * scale) / 2}px, ${-scroll}px) scale(${scale})`;
  }

  const latestFit = useRef(fit);
  useIsomorphicLayoutEffect(() => {
    latestFit.current = fit;
    fit();
  });

  useEffect(() => {
    const observer = new ResizeObserver(() => latestFit.current());
    observer.observe(windowRef.current!);
    document.fonts.ready.then(() => {
      latestFit.current();
      pageRef.current?.classList.add('live'); // from now on, changes glide instead of jump
    });
    return () => observer.disconnect();
  }, []);

  return { windowRef, pageRef };
}
