import React, { useEffect, useRef } from "react";
import { useResolvedTheme } from "../../theme/theme";
import { GLYPHS, cssColor, prefersReducedMotion, whileVisible, type Glyph } from "./dots";

/**
 * Sevof's figure: one sheet of dots that redraws itself into what Sevof is doing —
 * finding, writing, publishing, refreshing. Dots swell under the pointer. Decorative.
 */
const DotFigure: React.FC<{
  glyph: Glyph;
  /** Dots per row and column; the sheet is always square unless `columns` is set. */
  size?: number;
  columns?: number;
  /** Draws the empty dots of the sheet too. */
  ground?: boolean;
  className?: string;
}> = ({ glyph, size = 25, columns = size, ground = true, className = "" }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const target = useRef(glyph);
  const theme = useResolvedTheme();

  useEffect(() => {
    target.current = glyph;
  }, [glyph]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const on = cssColor(canvas, "--color-signal");
    const off = cssColor(canvas, "--color-line-strong");
    const fill = new Float32Array(size * columns);
    const pointer = { x: -1e4, y: -1e4 };
    const still = prefersReducedMotion();

    const frame = (time: number) => {
      const { width, height } = canvas.getBoundingClientRect();
      const step = Math.min(width / columns, height / size);
      const left = (width - step * columns) / 2;
      const top = (height - step * size) / 2;
      const shape = GLYPHS[target.current];
      ctx.clearRect(0, 0, width, height);

      for (const lit of [false, true]) {
        ctx.fillStyle = lit ? on : off;
        ctx.beginPath();
        for (let row = 0; row < size; row++) {
          for (let col = 0; col < columns; col++) {
            const i = row * columns + col;
            const x = left + (col + 0.5) * step;
            const y = top + (row + 0.5) * step;
            if (!lit) {
              const goal = shape(((col + 0.5) * 2 - columns) / size, (row + 0.5) * (2 / size) - 1);
              // A little slower toward the far corner, so a change sweeps across the sheet.
              fill[i] += (goal - fill[i]) * (still ? 1 : 0.05 + 0.09 * (1 - (row + col) / (size + columns)));
            }
            const isLit = fill[i] > 0.12;
            if (isLit !== lit || (!lit && !ground)) continue;
            const near = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / (step * 4));
            const breath = isLit ? 0.03 * Math.sin(time / 700 + (row + col) * 0.5) : 0;
            const radius = step * Math.min(0.48, (isLit ? 0.16 + 0.26 * fill[i] : 0.07) + breath + near * 0.14);
            ctx.moveTo(x + radius, y);
            ctx.arc(x, y, radius, 0, Math.PI * 2);
          }
        }
        ctx.fill();
      }
    };

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };
    window.addEventListener("pointermove", move, { passive: true });
    const stop = whileVisible(canvas, frame);
    return () => {
      window.removeEventListener("pointermove", move);
      stop();
    };
  }, [size, columns, ground, theme]);

  // Under reduced motion there is no loop to pick the new shape up, so the canvas is remounted instead.
  return <canvas key={prefersReducedMotion() ? glyph : "figure"} ref={canvasRef} aria-hidden="true" className={`block ${className}`} />;
};

export default DotFigure;
