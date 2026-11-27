"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { LEAK_TODAY, LEAK_WITH_CLOPHY } from "@/data/visuals";
import { cn } from "@/lib/utils";

export function LeakMap() {
  const [mode, setMode] = useState<"today" | "clophy">("today");
  const reduceMotion = useReducedMotion();
  const headingId = useId();
  const isToday = mode === "today";

  return (
    <section
      className="bg-cream py-20 sm:py-24 lg:py-28"
      aria-labelledby={headingId}
    >
      <Container size="wide" className="max-w-[1200px]">
        <SectionLabel number="02" label="Where leads leak" />
        <h2
          id={headingId}
          className="mt-4 max-w-3xl font-tight text-3xl font-semibold leading-[1.05] text-navy sm:text-4xl lg:text-5xl"
        >
          Where your leads leak{" "}
          <span className="text-amber underline decoration-amber decoration-2 underline-offset-[0.18em]">
            today.
          </span>
        </h2>

        <div
          className="mt-8 inline-flex rounded-full border border-border bg-white p-1"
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
                  ? "bg-navy text-white"
                  : "text-navy/60 hover:text-navy",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-[10px] uppercase tracking-label text-navy/40">
          Illustrative
        </p>

        <div
          className="relative mx-auto mt-10 max-w-md"
          role="tabpanel"
        >
          <div className="mx-auto h-8 w-[70%] rounded-t-3xl border border-border bg-navy/10" />
          <div className="relative mx-auto border-x border-border bg-gradient-to-b from-navy/10 to-white px-6 py-8"
            style={{
              clipPath: "polygon(8% 0, 92% 0, 72% 100%, 28% 100%)",
            }}
          >
            <div className="flex flex-col items-center gap-6 py-4">
              {(isToday ? LEAK_TODAY : LEAK_WITH_CLOPHY).map((item, index) => (
                <motion.div
                  key={`${mode}-${item.id}`}
                  initial={reduceMotion ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: isToday && index < 3 ? 0.55 : 1, y: 0 }}
                  className="relative w-full max-w-[12rem]"
                >
                  <div
                    className={cn(
                      "rounded-full px-3 py-2 text-center text-xs font-semibold",
                      isToday
                        ? "bg-red-50 text-red-700 ring-1 ring-red-200"
                        : "bg-amber/15 text-navy ring-1 ring-amber/40",
                    )}
                  >
                    {item.label}
                  </div>
                  {isToday ? (
                    <span className="absolute -right-2 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-red-400/80" aria-hidden />
                  ) : null}
                </motion.div>
              ))}
            </div>
          </div>
          <div
            className={cn(
              "mx-auto mt-2 flex h-16 w-40 items-center justify-center rounded-2xl border text-sm font-semibold",
              isToday
                ? "border-dashed border-border bg-white text-navy/40"
                : "border-amber/50 bg-amber/15 text-navy shadow-[0_0_24px_-8px_rgba(232,168,56,0.5)]",
            )}
          >
            Clients
          </div>
        </div>
      </Container>
    </section>
  );
}
