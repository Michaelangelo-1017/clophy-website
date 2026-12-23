/** Returns dot strength from 0 (none) to 1 (full) at a point from 0 to 1. */
export type Mask = (u: number, v: number) => number;

export function drawHalftone(
  canvas: HTMLCanvasElement,
  mask: Mask,
  cell = 9,
  color = "#141416",
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width, height } = canvas;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = color;
  const maxRadius = cell * 0.62;
  for (let y = cell / 2; y < height; y += cell) {
    for (let x = cell / 2; x < width; x += cell) {
      const strength = mask(x / width, y / height);
      if (strength <= 0.04) continue;
      ctx.beginPath();
      ctx.arc(x, y, Math.min(maxRadius, maxRadius * strength), 0, 7);
      ctx.fill();
    }
  }
}

/** Head and shoulders, used when the portrait photo cannot load. */
export const silhouetteMask: Mask = (u, v) => {
  const headDistance = Math.hypot((u - 0.5) / 0.19, (v - 0.36) / 0.15);
  const head = headDistance < 1 ? 1 - headDistance * 0.35 : 0;
  const bodyDistance = Math.hypot((u - 0.5) / 0.5, (v - 1.05) / 0.55);
  const body = v > 0.55 && bodyDistance < 1 ? 0.9 - bodyDistance * 0.4 : 0;
  const neck = Math.abs(u - 0.5) < 0.07 && v > 0.46 && v < 0.6 ? 0.7 : 0;
  const shade = 0.85 + 0.15 * Math.sin(u * 9);
  return Math.max(head, body, neck) * shade;
};

export const microphoneMask: Mask = (u, v) => {
  const cx = 0.6;
  const cy = 0.36;
  const r = 0.085;
  let strength = 0;

  if (Math.abs(u - cx) < r) {
    const top = cy - 0.19 + r;
    const bottom = cy + 0.19 - r;
    const inBarrel = v > top && v < bottom;
    const inCap = Math.hypot(u - cx, v - (v < cy ? top : bottom)) < r;
    if (inBarrel || inCap) {
      strength = 0.55 + 0.45 * Math.cos(((u - cx) / r) * 1.2);
    }
  }
  const cradle = Math.hypot(u - cx, (v - 0.43) / 1.2);
  if (v > 0.43 && cradle > 0.115 && cradle < 0.135) {
    strength = Math.max(strength, 0.85);
  }
  if (Math.abs(u - cx) < 0.006 && v > 0.55 && v < 0.86) {
    strength = Math.max(strength, 0.85);
  }
  if (Math.hypot((u - cx) / 0.15, (v - 0.88) / 0.032) < 1) {
    strength = Math.max(strength, 0.9);
  }
  return strength;
};

export type Crop = { x: number; y: number; width: number };

/**
 * Builds a mask from a photo: the darker the pixel, the bigger the dot.
 * Blue studio backdrop pixels are skipped so only the person is drawn.
 */
export function photoMask(
  image: HTMLImageElement,
  crop: Crop,
  columns: number,
  rows: number,
): Mask | null {
  const sample = document.createElement("canvas");
  sample.width = columns;
  sample.height = rows;
  const ctx = sample.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  const sw = crop.width * image.naturalWidth;
  const sh = (sw * rows) / columns;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, columns, rows);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(
    image,
    crop.x * image.naturalWidth,
    crop.y * image.naturalHeight,
    sw,
    sh,
    0,
    0,
    columns,
    rows,
  );
  const { data } = ctx.getImageData(0, 0, columns, rows);

  return (u, v) => {
    const col = Math.min(columns - 1, Math.floor(u * columns));
    const row = Math.min(rows - 1, Math.floor(v * rows));
    const i = (row * columns + col) * 4;
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    if (b - r > 45 && b - g > 20) return 0;
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    // Stretch the range so skin tones separate from hair and clothing.
    const t = Math.min(1, Math.max(0, (luminance - 0.08) / 0.62));
    return 1 - 0.88 * Math.pow(t, 0.75);
  };
}
