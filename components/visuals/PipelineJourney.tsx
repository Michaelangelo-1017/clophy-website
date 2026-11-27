"use client";

import { useEffect, useId, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionLabel } from "@/components/shared/SectionLabel";
import {
  PIPELINE_HIGHLIGHT_EVENT,
  PIPELINE_NODES,
} from "@/data/visuals";
import { cn } from "@/lib/utils";

function SceneMock({ id }: { id: string }) {
  switch (id) {
    case "application":
      return (
        <div className="rounded-xl border border-white/15 bg-white/5 p-3">
          <div className="h-2 w-16 rounded bg-white/20" />
          <div className="mt-3 space-y-2">
            <div className="h-2 w-full rounded bg-white/10" />
            <div className="h-2 w-4/5 rounded bg-white/10" />
          </div>
          <div className="mt-3 inline-flex rounded-full bg-amber px-2 py-0.5 text-[10px] font-semibold text-ink">
            Score 92
          </div>
        </div>
      );
    case "qualified":
      return (
        <div className="space-y-2 rounded-xl border border-white/15 bg-white/5 p-3">
          {["Budget fit", "Timeline", "Decision maker"].map((item) => (
            <div key={item} className="flex items-center gap-2 text-[11px] text-white/75">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber text-[8px] text-ink">
                ✓
              </span>
              {item}
            </div>
          ))}
        </div>
      );
    case "booked":
      return (
        <div className="rounded-xl border border-white/15 bg-white/5 p-3">
          <div className="grid grid-cols-4 gap-1">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-6 rounded",
                  i === 5 ? "bg-amber text-[8px] font-semibold text-ink grid place-items-center" : "bg-white/10",
                )}
              >
                {i === 5 ? "2pm" : ""}
              </div>
            ))}
          </div>
        </div>
      );
    case "reminded":
      return (
        <div className="rounded-xl border border-white/15 bg-white/5 p-3">
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-amber px-3 py-2 text-[11px] font-medium text-ink">
            Reminder: call tomorrow at 2pm
          </div>
        </div>
      );
    case "followed-up":
      return (
        <div className="space-y-2 rounded-xl border border-white/15 bg-white/5 p-3">
          <div className="rounded-lg bg-white/10 px-2 py-1.5 text-[10px] text-white/70">
            Re: next steps
          </div>
          <div className="rounded-lg bg-white/10 px-2 py-1.5 text-[10px] text-white/70">
            Checking in…
          </div>
        </div>
      );
    default:
      return (
        <div className="rounded-xl border border-white/15 bg-white/5 p-3">
          <div className="flex gap-2">
            <div className="flex-1 rounded-lg border border-dashed border-white/20 p-2 text-[10px] text-white/45">
              Lead
            </div>
            <div className="flex-1 rounded-lg border border-amber/50 bg-amber/20 p-2 text-[10px] font-semibold text-amber">
              Client
            </div>
          </div>
        </div>
      );
  }
}

type PipelineJourneyProps = {
  headingAccent?: string;
  className?: string;
  compact?: boolean;
};

export function PipelineJourney({
  className,
  compact = false,
}: PipelineJourneyProps) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const labelId = useId();

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % PIPELINE_NODES.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion]);

  useEffect(() => {
    const onHighlight = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      const index = PIPELINE_NODES.findIndex((n) => n.id === detail);
      if (index >= 0) {
        setPaused(true);
        setActive(index);
      }
    };
    window.addEventListener(PIPELINE_HIGHLIGHT_EVENT, onHighlight);
    return () =>
      window.removeEventListener(PIPELINE_HIGHLIGHT_EVENT, onHighlight);
  }, []);

  const select = (index: number) => {
    setPaused(true);
    setActive(index);
  };

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-navy text-white",
        compact ? "py-16 sm:py-20" : "py-20 sm:py-24 lg:py-28",
        className,
      )}
      aria-labelledby={labelId}
    >
      <Container size="wide" className="relative max-w-[1200px]">
        <SectionLabel number="01" label="How it works" tone="dark" />
        <h2
          id={labelId}
          className="mt-4 font-tight text-3xl font-semibold leading-[1.05] text-balance text-white sm:text-4xl lg:text-5xl"
        >
          See where every{" "}
          <span className="text-amber underline decoration-amber decoration-2 underline-offset-[0.18em]">
            lead goes.
          </span>
        </h2>

        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible lg:grid-cols-6">
          {PIPELINE_NODES.map((node, index) => {
            const isActive = index === active;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => select(index)}
                onFocus={() => select(index)}
                aria-pressed={isActive}
                className={cn(
                  "w-[78%] shrink-0 snap-start rounded-3xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber md:w-auto",
                  isActive
                    ? "border-amber/50 bg-white/10 shadow-[0_0_30px_-12px_rgba(232,168,56,0.7)]"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25",
                )}
              >
                <p className="text-[10px] font-semibold uppercase tracking-label text-amber">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="mt-3">
                  <SceneMock id={node.id} />
                </div>
                <p className="mt-3 text-sm font-semibold text-white">
                  {node.label}
                </p>
                <p className="mt-1 text-xs leading-snug text-white/60">
                  {node.detail}
                </p>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function highlightPipelineNode(nodeId: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(PIPELINE_HIGHLIGHT_EVENT, { detail: nodeId }),
  );
}
