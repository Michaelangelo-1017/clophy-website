"use client";

import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import {
  PIPELINE_HIGHLIGHT_EVENT,
  PIPELINE_NODES,
} from "@/data/visuals";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";
import { cn } from "@/lib/utils";

type PipelineJourneyProps = {
  heading?: string;
  className?: string;
  compact?: boolean;
};

export function PipelineJourney({
  heading = "See where every lead goes.",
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
    }, 2200);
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
        "relative overflow-hidden bg-ink text-white",
        compact ? "py-16 sm:py-20" : "py-20 sm:py-24 lg:py-28",
        className,
      )}
      aria-labelledby={labelId}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(232,168,56,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(232,168,56,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden
      />

      <Container size="wide" className="relative">
        <motion.h2
          id={labelId}
          className="max-w-3xl font-display text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          {heading}
        </motion.h2>

        {/* Desktop horizontal */}
        <div className="mt-12 hidden md:block">
          <ol className="relative flex items-start justify-between gap-2">
            <div
              className="absolute left-0 right-0 top-5 h-px bg-white/15"
              aria-hidden
            />
            <motion.div
              className="absolute left-0 top-5 h-px origin-left bg-amber shadow-[0_0_12px_rgba(232,168,56,0.8)]"
              style={{
                width: `${(active / (PIPELINE_NODES.length - 1)) * 100}%`,
              }}
              aria-hidden
            />
            {PIPELINE_NODES.map((node, index) => {
              const isActive = index === active;
              return (
                <li key={node.id} className="relative z-10 flex-1">
                  <button
                    type="button"
                    onClick={() => select(index)}
                    onFocus={() => select(index)}
                    aria-pressed={isActive}
                    aria-describedby={isActive ? `${labelId}-detail` : undefined}
                    className="group flex w-full flex-col items-center text-center focus-visible:outline-none"
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full border-2 transition duration-300",
                        isActive
                          ? "border-amber bg-amber text-ink shadow-[0_0_20px_rgba(232,168,56,0.65)]"
                          : "border-white/25 bg-ink text-white/70 group-hover:border-amber/60 group-focus-visible:border-amber group-focus-visible:ring-2 group-focus-visible:ring-amber",
                      )}
                    >
                      <span className="text-xs font-semibold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "mt-3 text-xs font-semibold uppercase tracking-label",
                        isActive ? "text-amber" : "text-white/55",
                      )}
                    >
                      {node.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Mobile vertical */}
        <ol className="mt-10 space-y-3 md:hidden">
          {PIPELINE_NODES.map((node, index) => {
            const isActive = index === active;
            return (
              <li key={node.id}>
                <button
                  type="button"
                  onClick={() => select(index)}
                  aria-pressed={isActive}
                  className={cn(
                    "flex w-full items-center gap-4 rounded-2xl border px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber",
                    isActive
                      ? "border-amber/50 bg-amber/10"
                      : "border-white/10 bg-white/[0.03]",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                      isActive
                        ? "border-amber bg-amber text-ink"
                        : "border-white/20 text-white/70",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">
                      {node.label}
                    </span>
                    {isActive ? (
                      <span className="mt-1 block text-sm text-white/65">
                        {node.detail}
                      </span>
                    ) : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div
          id={`${labelId}-detail`}
          className="mt-8 hidden rounded-2xl border border-amber/30 bg-amber/10 px-5 py-4 md:block"
          role="status"
          aria-live="polite"
        >
          <p className="text-xs font-semibold uppercase tracking-label text-amber">
            {PIPELINE_NODES[active]?.label}
          </p>
          <p className="mt-2 max-w-xl text-base text-white/85">
            {PIPELINE_NODES[active]?.detail}
          </p>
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
