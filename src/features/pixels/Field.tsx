'use client';
import { useEffect, useRef } from 'react';
import { prefersStill } from './dissolve';
import { startPixelField } from './pixel-field';

/** Pixel background. Put it first inside a `.dark` element. */
export function Field() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => startPixelField(canvas.current!, { moving: !prefersStill() }), []);
  return <canvas ref={canvas} className="field" aria-hidden="true" />;
}
