"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type ProofImageProps = {
  src: string;
  alt: string;
  label: string;
  className?: string;
  aspect?: "square" | "video" | "wide";
};

export function ProofImage({
  src,
  alt,
  label,
  className,
  aspect = "square",
}: ProofImageProps) {
  const [failed, setFailed] = useState(false);
  const ratio =
    aspect === "video"
      ? "aspect-video"
      : aspect === "wide"
        ? "aspect-[16/10]"
        : "aspect-square";

  if (failed) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-amber/40 bg-white/[0.03] px-3 text-center",
          ratio,
          className,
        )}
        role="img"
        aria-label={`Placeholder for ${label}`}
      >
        <span className="text-[10px] font-semibold uppercase tracking-label text-amber">
          Placeholder
        </span>
        <span className="text-xs text-white/55">{label}</span>
        <span className="max-w-full truncate px-2 font-mono text-[10px] text-white/35">
          {src.replace("/images/proof/", "")}
        </span>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden rounded-2xl", ratio, className)}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 40vw, 180px"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
