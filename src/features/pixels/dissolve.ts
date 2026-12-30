// Fills a canvas with blocks, or clears them, in a loose left to right order.
// The page transition and the preview share this, so they always move the same way.

const tones = ['#6a3df0', '#8b67ff', '#2a1784', '#c9b8ff', '#4a26b8', '#130e38'];
const randomTone = () => tones[Math.floor(Math.random() * tones.length)];

export const prefersStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

type Options = { columns: number; rows: number; ms: number; delay?: number; direction: 'cover' | 'clear' };

export function dissolve(canvas: HTMLCanvasElement, { columns, rows, ms, delay = 0, direction }: Options) {
  const context = canvas.getContext('2d')!;
  canvas.width = columns;
  canvas.height = rows;
  const blocks = Array.from({ length: columns * rows }, (_, i) => {
    const x = i % columns;
    return { x, y: Math.floor(i / columns), order: (x / columns) * 0.5 + Math.random() * 0.5 };
  }).sort((a, b) => a.order - b.order);

  const fill = ({ x, y }: { x: number; y: number }) => {
    context.fillStyle = randomTone();
    context.fillRect(x, y, 1, 1);
  };
  if (direction === 'clear') blocks.forEach(fill);

  return new Promise<void>((done) => {
    const start = performance.now() + delay;
    let next = 0;
    const step = (time: number) => {
      const target = Math.min(blocks.length, Math.ceil((Math.max(0, time - start) / ms) * blocks.length));
      for (; next < target; next++) {
        if (direction === 'cover') fill(blocks[next]);
        else context.clearRect(blocks[next].x, blocks[next].y, 1, 1);
      }
      if (next < blocks.length) requestAnimationFrame(step);
      else done();
    };
    requestAnimationFrame(step);
  });
}

const BLOCK_SIZE = 26;

/** Covers an element in blocks, then clears them so it comes into focus. */
export async function resolveElement(element: HTMLElement) {
  if (prefersStill()) return;
  element.querySelector(':scope > .mosaic')?.remove();
  const canvas = document.createElement('canvas');
  canvas.className = 'mosaic';
  element.append(canvas);
  await dissolve(canvas, {
    columns: Math.max(4, Math.round(element.offsetWidth / BLOCK_SIZE)),
    rows: Math.max(2, Math.round(element.offsetHeight / BLOCK_SIZE)),
    ms: 750,
    delay: 180,
    direction: 'clear',
  });
  canvas.remove();
}
