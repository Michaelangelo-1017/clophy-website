"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

type ProofImageProps = {
  src: string;
  alt: string;
  className?: string;
  aspect?: "square" | "video" | "wide";
};

/** Only render when a real src is passed — no public placeholders. */
export function ProofImage({
  src,
  alt,
  className,
  aspect = "square",
}: ProofImageProps) {
  const ratio =
    aspect === "video"
      ? "aspect-video"
      : aspect === "wide"
        ? "aspect-[16/10]"
        : "aspect-square";

  return (
    <div className={cn("relative overflow-hidden rounded-2xl", ratio, className)}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 40vw, 180px"
      />
    </div>
  );
}
