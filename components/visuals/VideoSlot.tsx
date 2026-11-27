"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { STORY_VIDEO_CAPTION, STORY_VIDEO_URL } from "@/data/visuals";
import { cn } from "@/lib/utils";

type VideoSlotProps = {
  caption?: string;
  className?: string;
  /** Shown when no video URL — founder photo + pull quote */
  fallbackPortraitSrc?: string | null;
  pullQuote?: string;
};

function toEmbedUrl(url: string): string | null {
  if (!url.trim()) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu")) {
      const id =
        parsed.searchParams.get("v") ||
        parsed.pathname.split("/").filter(Boolean).pop();
      if (!id) return null;
      return `https://www.youtube.com/embed/${id}`;
    }
    if (parsed.hostname.includes("loom.com")) {
      return url.replace("/share/", "/embed/");
    }
    return url;
  } catch {
    return null;
  }
}

export function VideoSlot({
  caption = STORY_VIDEO_CAPTION,
  className,
  fallbackPortraitSrc,
  pullQuote = "They had the leads. They wanted the booked calls.",
}: VideoSlotProps) {
  const embed = toEmbedUrl(STORY_VIDEO_URL);
  const [playing, setPlaying] = useState(false);

  return (
    <div className={cn("w-full", className)}>
      <div className="relative aspect-video overflow-hidden rounded-[1.75rem] border border-border bg-navy/5 shadow-card">
        {embed && playing ? (
          <iframe
            src={`${embed}${embed.includes("?") ? "&" : "?"}autoplay=1`}
            title="Story video"
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : embed ? (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex items-center justify-center bg-navy/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-inset"
            aria-label="Play story video"
          >
            {fallbackPortraitSrc ? (
              <Image
                src={fallbackPortraitSrc}
                alt=""
                fill
                className="object-cover opacity-40"
                sizes="(max-width: 768px) 100vw, 560px"
              />
            ) : null}
            <span className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-amber text-ink shadow-card">
              <Play className="h-7 w-7 fill-current" aria-hidden />
            </span>
          </button>
        ) : (
          <div className="absolute inset-0">
            {fallbackPortraitSrc ? (
              <Image
                src={fallbackPortraitSrc}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 560px"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-navy/15 to-amber/10" />
            )}
            <div className="absolute inset-0 bg-navy/45" />
            <p className="absolute inset-x-6 bottom-6 font-tight text-xl font-semibold leading-snug text-white sm:text-2xl">
              “{pullQuote}”
            </p>
          </div>
        )}
      </div>
      {caption && embed ? (
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-navy/60">
          {caption}
        </p>
      ) : null}
    </div>
  );
}
