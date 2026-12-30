import { seededRandom } from './seeded-random';

const SIZE = 9;
const MIDDLE = (SIZE - 1) / 2;
const palettes = [
  { ground: '#6a3df0', main: '#c9b8ff', accent: '#ffffff' },
  { ground: '#130e38', main: '#8b67ff', accent: '#ffb59e' },
  { ground: '#c9b8ff', main: '#6a3df0', accent: '#130e38' },
  { ground: '#4a26c4', main: '#ffb59e', accent: '#ffffff' },
];

/** Picks blocks for the left half and mirrors them, so the pattern is symmetrical. */
function drawPattern(seed: number, { main, accent }: { main: string; accent: string }) {
  const random = seededRandom(seed);
  const blocks: { x: number; y: number; fill: string }[] = [];
  for (let y = 1; y < SIZE - 1; y++) {
    for (let x = 1; x <= MIDDLE; x++) {
      const value = random();
      if (value <= 0.42) continue;
      const fill = value > 0.8 ? accent : main;
      blocks.push({ x, y, fill });
      if (x !== MIDDLE) blocks.push({ x: SIZE - 1 - x, y, fill });
    }
  }
  return blocks;
}

/** A project's own pattern. The seed comes from content/projects.ts. */
export function PixelIcon({ seed, tone }: { seed: number; tone: number }) {
  const palette = palettes[tone % palettes.length];
  return (
    <svg className="pix" viewBox={`0 0 ${SIZE} ${SIZE}`} shapeRendering="crispEdges" aria-hidden="true">
      <rect width={SIZE} height={SIZE} fill={palette.ground} />
      {drawPattern(seed, palette).map(({ x, y, fill }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />
      ))}
    </svg>
  );
}
