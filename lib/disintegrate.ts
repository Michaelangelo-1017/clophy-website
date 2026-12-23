import type { AppLogo } from "@/lib/app-logos";

export type Tile = { x: number; y: number; size: number; logo: AppLogo };

type Dot = {
  x: number;
  y: number;
  dx: number;
  dy: number;
  delay: number;
  colour: string;
};

const LIFE = 1000;
const SWEEP = 500;

/** Draws the tiles once, off screen, and reads them back as coloured dots. */
function tilesToDots(
  tiles: Tile[],
  width: number,
  height: number,
  step: number,
): Dot[] {
  const sheet = document.createElement("canvas");
  sheet.width = width;
  sheet.height = height;
  const ctx = sheet.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];

  for (const { x, y, size, logo } of tiles) {
    // No border: a 1px line cannot survive being turned into bigger dots.
    ctx.fillStyle = "#fbeecb";
    ctx.fillRect(x, y, size, size);
    const logoSize = size * 0.46;
    ctx.save();
    ctx.translate(x + (size - logoSize) / 2, y + (size - logoSize) / 2);
    ctx.scale(logoSize / 24, logoSize / 24);
    ctx.fillStyle = logo.color;
    ctx.fill(new Path2D(logo.path));
    ctx.restore();
  }

  const { data } = ctx.getImageData(0, 0, width, height);
  const dots: Dot[] = [];
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const i = (y * width + x) * 4;
      if (data[i + 3] < 128) continue;
      dots.push({
        x,
        y,
        dx: 20 + Math.random() * 70,
        dy: -20 - Math.random() * 90,
        // Starts on the left and sweeps across, with some scatter.
        delay: (x / width) * SWEEP * 0.6 + Math.random() * SWEEP * 0.4,
        colour: `rgb(${data[i]}, ${data[i + 1]}, ${data[i + 2]})`,
      });
    }
  }
  // Grouped by colour, so the brush colour changes as rarely as possible.
  return dots.sort((a, b) => (a.colour < b.colour ? -1 : 1));
}

/** Breaks the tiles into dots that drift away. Returns a function to stop it. */
export function disintegrate(
  canvas: HTMLCanvasElement,
  tiles: Tile[],
): () => void {
  const width = Math.round(canvas.clientWidth);
  const height = Math.round(canvas.clientHeight);
  const ctx = canvas.getContext("2d");
  if (!ctx || !width || !height) return () => {};

  const ratio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.scale(ratio, ratio);

  const step = width > 700 ? 6 : 4;
  const dots = tilesToDots(tiles, width, height, step);
  let frame = 0;
  let start: number | undefined;

  const draw = (now: number) => {
    start ??= now;
    const elapsed = now - start;
    ctx.clearRect(0, 0, width, height);
    let colour = "";
    for (const dot of dots) {
      const t = Math.max(0, (elapsed - dot.delay) / LIFE);
      if (t >= 1) continue;
      if (dot.colour !== colour) {
        colour = dot.colour;
        ctx.fillStyle = colour;
      }
      const size = step * (1 - t);
      ctx.fillRect(dot.x + dot.dx * t * t, dot.y + dot.dy * t * t, size, size);
    }
    if (elapsed < LIFE + SWEEP) frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(frame);
}
