"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { LEAK_TODAY, LEAK_WITH_CLOPHY } from "@/data/visuals";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function LeakMap() {
  const [mode, setMode] = useState<"today" | "clophy">("today");
  const headingId = useId();
  const isToday = mode === "today";
  const items = isToday ? LEAK_TODAY : LEAK_WITH_CLOPHY;

  return (
    <section
      className="relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28"
      aria-labelledby={headingId}
    >
      <Container size="wide" className="relative">
        <motion.h2
          id={headingId}
          className="max-w-3xl font-display text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          Where your leads leak today.
        </motion.h2>

        <div
          className="mt-8 inline-flex rounded-full border border-white/15 bg-ink/40 p-1"
          role="tablist"
          aria-label="Pipeline comparison"
        >
          {(
            [
              ["today", "Today"],
              ["clophy", "With Clophy"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={mode === value}
              onClick={() => setMode(value)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-label transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber",
                mode === value
                  ? "bg-amber text-ink"
                  : "text-white/65 hover:text-white",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <p className="mt-3 text-[10px] uppercase tracking-label text-white/40">
          Illustrative
        </p>

        <div
          className="mt-10 rounded-3xl border border-white/10 bg-ink/50 p-6 sm:p-8"
          role="tabpanel"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {items.map((item, index) => (
              <div key={item.id} className="flex flex-1 items-center gap-3 md:flex-col md:gap-4">
                <div
                  className={cn(
                    "flex h-14 w-full items-center justify-center rounded-2xl border px-4 text-sm font-semibold md:h-20",
                    isToday
                      ? "border-red-400/30 bg-red-500/10 text-red-200/90 opacity-70"
                      : "border-amber/40 bg-amber/15 text-amber shadow-[0_0_20px_-6px_rgba(232,168,56,0.5)]",
                  )}
                >
                  {item.label}
                </div>
                {index < items.length - 1 ? (
                  <span
                    className={cn(
                      "hidden h-px w-8 shrink-0 md:block",
                      isToday ? "bg-white/20" : "bg-amber/50",
                    )}
                    aria-hidden
                  />
                ) : null}
                {index < items.length - 1 ? (
                  <span
                    className={cn(
                      "h-6 w-px md:hidden",
                      isToday ? "bg-white/20" : "bg-amber/50",
                    )}
                    aria-hidden
                  />
                ) : null}
              </div>
            ))}
          </div>

          {isToday ? (
            <p className="mt-6 text-sm text-white/55">
              Leads fade out at each leak point.
            </p>
          ) : (
            <p className="mt-6 text-sm text-white/55">
              Pipeline sealed — flow continues to clients.
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
