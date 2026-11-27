"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { STORY_VIDEO_CAPTION, STORY_VIDEO_URL } from "@/data/visuals";
import { cn } from "@/lib/utils";

type VideoSlotProps = {
  caption?: string;
  className?: string;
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
}: VideoSlotProps) {
  const embed = toEmbedUrl(STORY_VIDEO_URL);
  const [playing, setPlaying] = useState(false);

  return (
    <div className={cn("w-full", className)}>
      <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/10 bg-navy/60 shadow-card-lg">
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
            className="group absolute inset-0 flex items-center justify-center bg-gradient-to-br from-navy to-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-inset"
            aria-label="Play story video"
          >
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-amber text-ink shadow-[0_0_30px_rgba(232,168,56,0.55)] transition group-hover:scale-105">
              <Play className="h-7 w-7 fill-current" aria-hidden />
            </span>
          </button>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy to-ink px-6 text-center">
            <span className="text-[10px] font-semibold uppercase tracking-label text-amber">
              Video coming soon
            </span>
            <span className="max-w-sm text-sm text-white/60">
              Add your story link to <code className="text-amber/80">STORY_VIDEO_URL</code>.
            </span>
          </div>
        )}
      </div>
      {caption ? (
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
          {caption}
        </p>
      ) : null}
    </div>
  );
}
