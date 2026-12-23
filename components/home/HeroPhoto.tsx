"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Point = [x: number, y: number];

/** Where the face is on the podcast cover, as percentages. */
const FACE: Point = [49, 23];
/** Blocks across the picture at each step of the opening. The last one stays. */
const STEPS = [16, 25, 40, 62, 94, 136];
const STEP_MS = 170;
/** How long the focus waits before it drifts back to the face. */
const REST_MS = 1800;

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Pixelated podcast cover that comes into focus wherever you point. */
export function HeroPhoto({ src, alt }: { src: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // The photo can finish loading before React is listening for it.
    if (image.current?.complete && image.current.naturalWidth) setLoaded(true);
  }, []);

  const drawBlocks = useCallback((count: number) => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx || !canvas.current || !image.current) return;
    const { naturalWidth, naturalHeight } = image.current;
    const rows = Math.round((count * naturalHeight) / naturalWidth);
    canvas.current.width = count;
    canvas.current.height = rows;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(image.current, 0, 0, count, rows);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    let step = reducedMotion() ? STEPS.length - 1 : 0;
    let timer = 0;
    const next = () => {
      drawBlocks(STEPS[step]);
      step += 1;
      if (step < STEPS.length) timer = window.setTimeout(next, STEP_MS);
      else setReady(true);
    };
    next();
    return () => window.clearTimeout(timer);
  }, [loaded, drawBlocks]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let at: Point = [...FACE];
    let target: Point = FACE;
    let frame = 0;
    let rest = 0;

    const tick = () => {
      at = [
        at[0] + (target[0] - at[0]) * 0.14,
        at[1] + (target[1] - at[1]) * 0.14,
      ];
      el.style.setProperty("--x", `${at[0]}%`);
      el.style.setProperty("--y", `${at[1]}%`);
      const far = Math.hypot(target[0] - at[0], target[1] - at[1]) > 0.05;
      frame = far ? requestAnimationFrame(tick) : 0;
    };
    const aim = (point: Point) => {
      target = point;
      if (reducedMotion()) at = [...point];
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const goHome = () => aim(FACE);
    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      window.clearTimeout(rest);
      aim([
        ((event.clientX - rect.left) / rect.width) * 100,
        ((event.clientY - rect.top) / rect.height) * 100,
      ]);
      rest = window.setTimeout(goHome, REST_MS);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerdown", onMove);
    el.addEventListener("pointerleave", goHome);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onMove);
      el.removeEventListener("pointerleave", goHome);
      window.clearTimeout(rest);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="hero-photo">
      <div className={`focus${ready ? " ready" : ""}`} ref={box}>
        <canvas ref={canvas} aria-hidden="true" />
        <Image
          ref={image}
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 860px) 209vw, 1170px"
          onLoad={() => setLoaded(true)}
        />
      </div>
    </div>
  );
}
