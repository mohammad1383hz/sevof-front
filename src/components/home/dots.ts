// Shapes for the dot-matrix figure. Each takes a point in a -1…1 square and returns
// how full the dot there is, 0…1, so edges come out as halftone rather than stair steps.

export type Glyph = "find" | "write" | "publish" | "refresh" | "rise";

const clamp = (n: number) => Math.max(0, Math.min(1, n));
/** Full inside `half`, fading out over `soft`. */
const line = (distance: number, half: number, soft = 0.12) => clamp((half + soft - Math.abs(distance)) / soft);
const segment = (x: number, y: number, ax: number, ay: number, bx: number, by: number) => {
  const dx = bx - ax;
  const dy = by - ay;
  const along = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy));
  return Math.hypot(x - ax - along * dx, y - ay - along * dy);
};

export const GLYPHS: Record<Glyph, (x: number, y: number) => number> = {
  // A magnifier with one find under the lens.
  find: (x, y) =>
    Math.max(
      line(Math.hypot(x + 0.16, y + 0.16) - 0.56, 0.03),
      line(segment(x, y, 0.3, 0.3, 0.78, 0.78), 0.06),
      line(Math.hypot(x + 0.16, y + 0.16), 0.1),
    ),
  // A page: heading, then lines of text.
  write: (x, y) => {
    const frame = Math.max(Math.abs(x) - 0.64, Math.abs(y) - 0.84);
    const text = [
      [-0.48, -0.36, 0.06, 0.07],
      [-0.12, -0.36, 0.36, 0.01],
      [0.16, -0.36, 0.36, 0.01],
      [0.44, -0.36, 0.02, 0.01],
    ].map(([row, from, to, half]) => line(segment(x, y, from, row, to, row), half, 0.07));
    return Math.max(line(frame, 0.01, 0.07), ...text);
  },
  // An arrow leaving the tray.
  publish: (x, y) =>
    Math.max(
      line(segment(x, y, 0, 0.3, 0, -0.74), 0.04),
      line(segment(x, y, 0, -0.76, -0.38, -0.38), 0.04),
      line(segment(x, y, 0, -0.76, 0.38, -0.38), 0.04),
      line(segment(x, y, -0.7, 0.76, 0.7, 0.76), 0.03),
      line(segment(x, y, -0.7, 0.76, -0.7, 0.34), 0.03),
      line(segment(x, y, 0.7, 0.76, 0.7, 0.34), 0.03),
    ),
  // Two arrows chasing each other round.
  refresh: (x, y) => {
    // The lower half is the upper half turned by 180 degrees.
    const [u, v] = y > 0 ? [-x, -y] : [x, y];
    const angle = Math.atan2(v, u);
    const arc = angle > -0.42 || angle < -2.95 ? 0 : line(Math.hypot(u, v) - 0.64, 0.03);
    const head = (px: number, py: number) =>
      Math.max(line(segment(px, py, 0.64, -0.2, 0.3, -0.24), 0.03), line(segment(px, py, 0.64, -0.2, 0.68, -0.58), 0.03));
    return Math.max(arc, head(x, y), head(-x, -y));
  },
  // Bars climbing to the right, as many as the sheet is wide.
  rise: (x, y) => {
    const column = Math.round((x + 2.3) / 0.546);
    const inBar = Math.abs(x + 2.3 - column * 0.546) < 0.2;
    return inBar && column >= 0 && column <= 8 && y > 0.62 - column * 0.17 ? 1 : 0;
  },
};

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const cssColor = (element: Element, name: string) => getComputedStyle(element).getPropertyValue(name).trim();

/** Runs `frame(time)` only while the canvas is on screen; once, still, under reduced motion. */
export function whileVisible(canvas: HTMLCanvasElement, frame: (time: number) => void) {
  const still = prefersReducedMotion();
  let id = 0;
  const loop = (time: number) => {
    frame(time);
    id = requestAnimationFrame(loop);
  };
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.getContext("2d")?.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (still) frame(0);
  };
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  const seen = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(id);
    if (entry.isIntersecting && !still) id = requestAnimationFrame(loop);
  });
  seen.observe(canvas);
  return () => {
    cancelAnimationFrame(id);
    size.disconnect();
    seen.disconnect();
  };
}
