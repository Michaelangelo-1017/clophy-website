"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { REPORT_PAGES } from "@/data/visuals";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";
import { cn } from "@/lib/utils";

type ReportPreviewProps = {
  showHeading?: boolean;
  className?: string;
};

export function ReportPreview({
  showHeading = true,
  className,
}: ReportPreviewProps) {
  const [page, setPage] = useState(0);
  const headingId = useId();
  const current = REPORT_PAGES[page];

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-ink py-20 text-white sm:py-24 lg:py-28",
        className,
      )}
      aria-labelledby={showHeading ? headingId : undefined}
    >
      <Container size="wide" className="relative">
        {showHeading ? (
          <>
            <motion.h2
              id={headingId}
              className="max-w-3xl font-display text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              What you get for free.
            </motion.h2>
            <motion.p
              className="mt-4 max-w-xl text-lg text-white/70"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              A written Pipeline Report, yours to keep.
            </motion.p>
          </>
        ) : null}

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div
            className="inline-flex flex-wrap gap-2"
            role="tablist"
            aria-label="Sample report pages"
          >
            {REPORT_PAGES.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={page === index}
                onClick={() => setPage(index)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-label transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber",
                  page === index
                    ? "border-amber bg-amber text-ink"
                    : "border-white/15 text-white/65 hover:border-white/35 hover:text-white",
                )}
              >
                {item.tab}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-gradient-to-b from-navy to-ink p-1 shadow-card-lg"
          >
            <div className="rounded-[1.5rem] border border-white/10 bg-cream p-6 text-ink sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-label text-muted">
                  Pipeline Report
                </p>
                <span className="rounded-full border border-amber/40 bg-amber/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-label text-amber-600">
                  Sample
                </span>
              </div>
              <h3 className="mt-6 font-display text-3xl text-ink">
                {current?.title}
              </h3>
              <ul className="mt-6 space-y-3">
                {current?.lines.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 text-sm leading-snug text-body sm:text-base"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber"
                      aria-hidden
                    />
                    {line}
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-xl border border-dashed border-border bg-navy/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-label text-amber-600">
                  Callout
                </p>
                <p className="mt-2 text-sm text-muted">
                  Sample content only — your report is written for your pipeline.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
