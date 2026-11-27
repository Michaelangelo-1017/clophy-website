"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { VideoSlot } from "@/components/visuals/VideoSlot";
import { ProofStrip } from "@/components/visuals/ProofStrip";
import { cn } from "@/lib/utils";

type StoryBlockProps = {
  eyebrow?: string;
  shortLines: readonly string[];
  fullParagraphs: readonly string[];
  showProof?: boolean;
  className?: string;
};

export function StoryBlock({
  eyebrow = "Why coaches and consultants",
  shortLines,
  fullParagraphs,
  showProof = true,
  className,
}: StoryBlockProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-ink py-20 text-white sm:py-24 lg:py-28",
        className,
      )}
    >
      <Container size="wide" className="relative">
        <p className="mb-6 text-xs font-semibold uppercase tracking-label text-amber">
          {eyebrow}
        </p>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <VideoSlot />

          <div>
            <div className="space-y-3 text-lg leading-snug text-white/80 sm:text-xl">
              {shortLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((v) => !v)}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
            >
              Read the full story
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition",
                  open && "rotate-180",
                )}
                aria-hidden
              />
            </button>

            <div
              id={panelId}
              hidden={!open}
              className="mt-6 space-y-4 border-t border-white/10 pt-6 text-base leading-relaxed text-white/70"
            >
              {fullParagraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        {showProof ? <ProofStrip className="mt-14" /> : null}
      </Container>
    </section>
  );
}
