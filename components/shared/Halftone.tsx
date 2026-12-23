"use client";

import { useEffect, useRef } from "react";
import {
  drawHalftone,
  microphoneMask,
  samplePhoto,
  silhouetteMask,
  type Crop,
} from "@/lib/halftone";

const PORTRAIT_CELL = 7;

type PortraitProps = { src: string; crop: Crop; label: string };

export function HalftonePortrait({ src, crop, label }: PortraitProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { x, y, width } = crop;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let cancelled = false;
    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      const columns = Math.ceil(canvas.width / PORTRAIT_CELL);
      const rows = Math.ceil(canvas.height / PORTRAIT_CELL);
      const photo = samplePhoto(image, { x, y, width }, columns, rows);
      if (photo) drawHalftone(canvas, photo.mask, PORTRAIT_CELL, photo.colour);
      else drawHalftone(canvas, silhouetteMask);
    };
    image.onerror = () => {
      if (!cancelled) drawHalftone(canvas, silhouetteMask);
    };
    image.src = src;
    return () => {
      cancelled = true;
    };
  }, [src, x, y, width]);

  return (
    <canvas ref={ref} width={560} height={700} role="img" aria-label={label} />
  );
}

export function HalftoneMicrophone() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (ref.current) drawHalftone(ref.current, microphoneMask);
  }, []);
  return <canvas ref={ref} width={760} height={540} aria-hidden="true" />;
}
