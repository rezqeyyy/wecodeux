import { seededRandom } from './seeded-random';

const COLUMNS = 16;
const ROWS = 12;
const tones = ['#6a3df0', '#8b67ff', '#2a1784', '#c9b8ff', '#4a26b8', '#130e38'];

/** Hides part of a picture behind blocks. 1 hides everything, 0 nothing. Same seed, same blocks. */
export function PixelCover({ hidden, seed }: { hidden: number; seed: number }) {
  const random = seededRandom(seed);
  const blocks = Array.from({ length: COLUMNS * ROWS }, (_, i) => ({
    x: i % COLUMNS,
    y: Math.floor(i / COLUMNS),
    // The right side clears last, the way the preview comes into focus elsewhere.
    order: ((i % COLUMNS) / COLUMNS) * 0.45 + random() * 0.55,
    tone: tones[Math.floor(random() * tones.length)],
  })).sort((a, b) => b.order - a.order);

  return (
    <svg className="cover" viewBox={`0 0 ${COLUMNS} ${ROWS}`} preserveAspectRatio="none" aria-hidden="true">
      {blocks.slice(0, Math.round(blocks.length * hidden)).map(({ x, y, tone }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={tone} />
      ))}
    </svg>
  );
}
