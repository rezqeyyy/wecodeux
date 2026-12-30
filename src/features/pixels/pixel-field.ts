// Draws the moving violet background on a tiny canvas that CSS scales up.
// One canvas pixel is one block on screen, so a frame costs almost nothing.

const FRAME_MS = 48;
const POINTER_RADIUS = 2.4;
const COOLING = 0.93;

const ramp = ['#0b0930', '#1d1266', '#4a26c4', '#6a3df0', '#7748f5'].map((hex) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)),
);

/** Slow waves: 0 is night, 1 is bright violet. x and y run from 0 to 1. */
function brightness(x: number, y: number, seconds: number) {
  const u = x * 2.6;
  const v = y * 1.5;
  const drift = Math.sin(u * 2.3 + seconds * 0.16 + Math.sin(v * 1.9 + seconds * 0.11) * 1.1);
  const swell = Math.cos(v * 2.7 - seconds * 0.13 + u * 1.2);
  return 0.52 + 0.34 * drift + 0.2 * swell;
}

/** Starts the background and returns a function that stops it. */
export function startPixelField(canvas: HTMLCanvasElement, { moving }: { moving: boolean }) {
  const context = canvas.getContext('2d')!;
  const host = canvas.parentElement!;
  let columns = 0;
  let rows = 0;
  let grain = new Float32Array(0); // fixed per block, gives the mosaic its texture
  let shade = new Float32Array(0); // left behind by the pointer, fades out
  let image: ImageData;
  let visible = true;
  let frame = 0;
  let last = 0;

  function draw(seconds: number) {
    for (let y = 0, i = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++, i++) {
        const level = brightness(x / columns, y / rows, seconds) + grain[i] + shade[i];
        shade[i] *= COOLING;
        const position = Math.min(0.9999, Math.max(0, level)) * (ramp.length - 1);
        const from = ramp[Math.floor(position)];
        const to = ramp[Math.floor(position) + 1];
        for (let c = 0; c < 3; c++) image.data[i * 4 + c] = from[c] + (to[c] - from[c]) * (position % 1);
        image.data[i * 4 + 3] = 255;
      }
    }
    context.putImageData(image, 0, 0);
  }

  function resize() {
    const block = innerWidth <= 900 ? 26 : 44;
    columns = canvas.width = Math.max(6, Math.ceil(canvas.clientWidth / block));
    rows = canvas.height = Math.max(4, Math.ceil(canvas.clientHeight / block));
    shade = new Float32Array(columns * rows);
    grain = Float32Array.from(shade, () => Math.random() * 0.13 - 0.065);
    image = context.createImageData(columns, rows);
    draw(last / 1000);
  }

  function darkenNearPointer(event: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    const px = ((event.clientX - box.left) / box.width) * columns;
    const py = ((event.clientY - box.top) / box.height) * rows;
    for (let y = Math.max(0, Math.floor(py - 3)); y < Math.min(rows, py + 3); y++) {
      for (let x = Math.max(0, Math.floor(px - 3)); x < Math.min(columns, px + 3); x++) {
        const distance = Math.hypot(x + 0.5 - px, y + 0.5 - py);
        if (distance >= POINTER_RADIUS) continue;
        const i = y * columns + x;
        shade[i] = Math.max(-0.75, shade[i] - (POINTER_RADIUS - distance) * 0.16);
      }
    }
  }

  function loop(time: number) {
    if (visible && time - last > FRAME_MS) {
      last = time;
      draw(time / 1000);
    }
    frame = requestAnimationFrame(loop);
  }

  const onScreen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  const onResize = new ResizeObserver(resize);
  resize();
  onScreen.observe(canvas);
  onResize.observe(canvas);
  if (moving) {
    host.addEventListener('pointermove', darkenNearPointer, { passive: true });
    frame = requestAnimationFrame(loop);
  }

  return () => {
    cancelAnimationFrame(frame);
    onScreen.disconnect();
    onResize.disconnect();
    host.removeEventListener('pointermove', darkenNearPointer);
  };
}
