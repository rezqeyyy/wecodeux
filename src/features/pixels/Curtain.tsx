'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { dissolve, prefersStill } from './dissolve';

const COVER_MS = 260;
const CLEAR_MS = 420;
const GIVE_UP_MS = 5000;

async function play(canvas: HTMLCanvasElement, direction: 'cover' | 'clear') {
  const grid = innerWidth <= 900 ? { columns: 8, rows: 14 } : { columns: 18, rows: 11 };
  canvas.style.visibility = 'visible';
  await dissolve(canvas, { ...grid, ms: direction === 'cover' ? COVER_MS : CLEAR_MS, direction });
  if (direction === 'clear') canvas.style.visibility = 'hidden';
}

/** The page a click leads to, or null when the browser should handle the click itself. */
function internalTarget(event: MouseEvent) {
  const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  if (event.defaultPrevented || event.button !== 0 || modified) return null;
  const link = (event.target as Element).closest('a');
  if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return null;
  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin || url.pathname === location.pathname) return null;
  return url.pathname + url.search + url.hash;
}

/** Page change: blocks cover the screen, the next page loads behind them, blocks clear. */
export function Curtain() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const covered = useRef(false);
  const giveUp = useRef<ReturnType<typeof setTimeout>>(undefined);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    async function onClick(event: MouseEvent) {
      const target = internalTarget(event);
      if (!target || prefersStill()) return;
      event.preventDefault(); // next/link sees this and leaves the navigation to us
      if (covered.current) return;
      covered.current = true;
      router.prefetch(target);
      await play(canvas.current!, 'cover');
      router.push(target);
      // Never leave the screen covered if the next page doesn't arrive.
      giveUp.current = setTimeout(uncover, GIVE_UP_MS);
    }
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  function uncover() {
    if (!covered.current || !canvas.current) return;
    covered.current = false;
    clearTimeout(giveUp.current);
    play(canvas.current, 'clear');
  }

  // Runs once the new page is on screen.
  useEffect(uncover, [pathname]);

  return <canvas ref={canvas} className="curtain" aria-hidden="true" />;
}
