import { ImageResponse } from 'next/og';

// The picture that shows up when someone shares the link on WhatsApp.
export const alt = 'WeCodeUX: build your website, see the price as you go';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const ramp = ['#0b0930', '#1d1266', '#341b94', '#4a26c4', '#6a3df0', '#7748f5'];
export default function Image() {
  const cells = [];
  for (let y = 0; y < 9; y++)
    for (let x = 0; x < 16; x++) {
      const k =
        0.5 +
        0.38 * Math.sin(x * 0.42 + Math.sin(y * 0.5)) +
        0.16 * Math.cos(y * 0.7 + x * 0.2) +
        (((x * 7 + y * 13) % 5) - 2) * 0.035;
      cells.push(
        <div
          key={`${x}-${y}`}
          style={{
            position: 'absolute',
            left: x * 75,
            top: y * 70,
            width: 75,
            height: 70,
            background: ramp[Math.min(5, Math.max(0, Math.floor(k * 6)))],
          }}
        />,
      );
    }
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', color: '#fff' }}>
      {cells}
      <div
        style={{ position: 'absolute', left: 70, top: 60, display: 'flex', fontSize: 40, fontWeight: 700 }}
      >
        WeCodeUX
      </div>
      <div
        style={{
          position: 'absolute',
          left: 70,
          bottom: 64,
          display: 'flex',
          flexDirection: 'column',
          fontSize: 92,
          lineHeight: 1.05,
          letterSpacing: -3,
        }}
      >
        <span>Build your website.</span>
        <span>See the price as you go.</span>
      </div>
    </div>,
    size,
  );
}
