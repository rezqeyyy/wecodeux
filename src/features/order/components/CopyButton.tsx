'use client';
import { useEffect, useState } from 'react';

const RESET_AFTER = 2000;

/** Two overlapping sheets, and a tick. Both are drawn in blocks, like the rest of the site. */
const icons = {
  copy: 'M0 0h7v1H0zM0 1h1v6H0zM6 1h1v1H6zM1 6h1v1H1zM3 3h7v1H3zM3 4h1v5H3zM9 4h1v5H9zM3 9h7v1H3z',
  tick: 'M0 5h2v1H0zM1 6h2v1H1zM2 7h2v1H2zM3 6h2v1H3zM4 5h2v1H4zM5 4h2v1H5zM6 3h2v1H6zM7 2h2v1H7zM8 1h2v1H8z',
};
const labels = { idle: 'Copy', copied: 'Copied', failed: 'Select it to copy' };

export function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<keyof typeof labels>('idle');

  useEffect(() => {
    if (state !== 'copied') return;
    const timer = setTimeout(() => setState('idle'), RESET_AFTER);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('failed');
    }
  };

  return (
    <button type="button" className={state === 'copied' ? 'copy copied' : 'copy'} onClick={copy}>
      <svg viewBox="0 0 10 10" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
        <path d={state === 'copied' ? icons.tick : icons.copy} />
      </svg>
      {labels[state]}
    </button>
  );
}
