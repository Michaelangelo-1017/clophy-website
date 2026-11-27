"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { VideoSlot } from "@/components/visuals/VideoSlot";
import { cn } from "@/lib/utils";

type StoryBlockProps = {
  shortLines: readonly string[];
  fullParagraphs: readonly string[];
  portraitSrc?: string | null;
  communityImages?: string[];
  className?: string;
  sectionNumber?: string;
};

export function StoryBlock({
  shortLines,
  fullParagraphs,
  portraitSrc,
  communityImages = [],
  className,
  sectionNumber = "04",
}: StoryBlockProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <section className={cn("bg-cream py-20 sm:py-24 lg:py-28", className)}>
      <Container size="wide" className="max-w-[1200px]">
        <SectionLabel
          number={sectionNumber}
          label="Why coaches and consultants"
        />
        <h2 className="mt-4 max-w-3xl font-tight text-3xl font-semibold leading-[1.05] text-navy sm:text-4xl lg:text-5xl">
          Why coaches and{" "}
          <span className="text-amber underline decoration-amber decoration-2 underline-offset-[0.18em]">
            consultants.
          </span>
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
          <VideoSlot fallbackPortraitSrc={portraitSrc} />

          <div>
            <div className="space-y-3 text-base leading-snug text-navy/75 sm:text-lg">
              {shortLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((v) => !v)}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
            >
              Read the full story
              <ChevronDown
                className={cn("h-4 w-4 transition", open && "rotate-180")}
                aria-hidden
              />
            </button>

            <div
              id={panelId}
              hidden={!open}
              className="mt-6 space-y-4 border-t border-border pt-6 text-base leading-relaxed text-navy/70"
            >
              {fullParagraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        {communityImages.length > 0 ? (
          <div className="mt-14 columns-2 gap-3 sm:columns-3">
            {communityImages.map((src) => (
              <div
                key={src}
                className="relative mb-3 break-inside-avoid overflow-hidden rounded-2xl border border-border"
              >
                <Image
                  src={src}
                  alt="Community proof"
                  width={640}
                  height={480}
                  className="h-auto w-full object-cover"
                />
              </div>
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
