import React, { useEffect, useRef } from "react";
import { cssColor, whileVisible } from "./dots";

/** A halftone hill that climbs from one side to the other: the backdrop behind the product window. Decorative. */
const DotField: React.FC<{ className?: string }> = ({ className = "" }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const color = cssColor(canvas, "--color-signal");
    const rtl = document.documentElement.dir === "rtl";
    const pointer = { x: -1e4, y: -1e4 };

    const frame = (time: number) => {
      const { width, height } = canvas.getBoundingClientRect();
      const step = width < 640 ? 9 : 13;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let x = step / 2; x < width; x += step) {
        const along = rtl ? 1 - x / width : x / width;
        // The hill: slow start, steep finish, a swell passing through.
        const crest = height * (0.86 - 0.84 * along ** 1.15 - 0.05 * Math.sin(along * 8 - time / 2600));
        for (let y = step / 2; y < height; y += step) {
          const depth = (y - crest) / (height * 0.55);
          const near = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 110);
          const fill = Math.max(0, Math.min(1, 0.12 + depth)) + near * 0.35;
          if (fill < 0.06) continue;
          const radius = step * Math.min(0.5, 0.52 * Math.sqrt(fill) * 0.95);
          ctx.moveTo(x + radius, y);
          ctx.arc(x, y, radius, 0, Math.PI * 2);
        }
      }
      ctx.fill();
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
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block ${className}`} />;
};

export default DotField;
