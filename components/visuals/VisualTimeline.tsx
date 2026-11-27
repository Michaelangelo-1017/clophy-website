"use client";

import { useState } from "react";
import { Container } from "@/components/shared/Container";
import { CTAButton } from "@/components/shared/CTAButton";
import { COMPLETED_MILESTONES } from "@/data/milestones";

type VisualTimelineProps = {
  initialCount?: number;
  showAboutLink?: boolean;
  className?: string;
};

export function VisualTimeline({
  initialCount = 6,
  showAboutLink = false,
  className,
}: VisualTimelineProps) {
  const [expanded, setExpanded] = useState(false);
  const items = expanded
    ? COMPLETED_MILESTONES
    : COMPLETED_MILESTONES.slice(0, initialCount);

  return (
    <section className={`bg-cream py-20 sm:py-24 ${className ?? ""}`}>
      <Container size="wide" className="max-w-[1200px]">
        <h2 className="font-tight text-3xl font-semibold text-navy sm:text-4xl">
          The journey{" "}
          <span className="text-amber underline decoration-amber decoration-2 underline-offset-[0.18em]">
            so far.
          </span>
        </h2>

        <ol className="mt-10 flex flex-col gap-4 md:flex-row md:gap-0 md:overflow-x-auto md:pb-2">
          {items.map((item, index) => (
            <li
              key={item.id}
              className="relative flex md:w-44 md:shrink-0 md:flex-col"
            >
              <div className="flex flex-col items-center md:w-full md:flex-row md:items-center">
                <span className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber text-[10px] font-semibold text-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index < items.length - 1 ? (
                  <>
                    <span className="my-1 h-6 w-px bg-amber/40 md:hidden" aria-hidden />
                    <span className="ml-2 hidden h-px flex-1 bg-amber/40 md:block" aria-hidden />
                  </>
                ) : null}
              </div>
              <div className="ml-4 md:ml-0 md:mt-4 md:pr-3">
                <p className="text-[10px] font-semibold uppercase tracking-label text-navy/40">
                  {item.shortDate}
                </p>
                <p className="mt-1 text-sm font-semibold text-navy">{item.title}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap gap-3">
          {COMPLETED_MILESTONES.length > initialCount ? (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="rounded-full border border-navy/20 px-4 py-2 text-xs font-semibold uppercase tracking-label text-navy transition hover:border-navy"
            >
              {expanded ? "Show less" : "See all"}
            </button>
          ) : null}
          {showAboutLink ? (
            <CTAButton href="/about" variant="secondary" withArrow>
              See the full journey
            </CTAButton>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
