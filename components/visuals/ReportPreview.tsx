"use client";

import { useId, useState } from "react";
import { Container } from "@/components/shared/Container";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { REPORT_PAGES } from "@/data/visuals";
import { cn } from "@/lib/utils";

type ReportPreviewProps = {
  showHeading?: boolean;
  className?: string;
};

export function ReportPreview({
  showHeading = true,
  className,
}: ReportPreviewProps) {
  const [active, setActive] = useState(1);
  const headingId = useId();

  return (
    <section
      className={cn("bg-cream py-20 sm:py-24 lg:py-28", className)}
      aria-labelledby={showHeading ? headingId : undefined}
    >
      <Container size="wide" className="max-w-[1200px]">
        {showHeading ? (
          <>
            <SectionLabel number="03" label="What you get for free" />
            <h2
              id={headingId}
              className="mt-4 max-w-3xl font-tight text-3xl font-semibold leading-[1.05] text-navy sm:text-4xl lg:text-5xl"
            >
              What you get{" "}
              <span className="text-amber underline decoration-amber decoration-2 underline-offset-[0.18em]">
                for free.
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-base text-navy/65">
              A written Pipeline Report, yours to keep.
            </p>
          </>
        ) : null}

        <div className="relative mx-auto mt-12 h-[22rem] max-w-3xl sm:h-[26rem]">
          {REPORT_PAGES.map((page, index) => {
            const offset = index - active;
            const isActive = index === active;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => setActive(index)}
                onFocus={() => setActive(index)}
                aria-pressed={isActive}
                className={cn(
                  "absolute left-1/2 top-0 w-[78%] max-w-sm -translate-x-1/2 rounded-2xl border border-border bg-white p-5 text-left shadow-card transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber sm:p-6",
                  isActive ? "z-30" : "z-10 hover:z-20",
                )}
                style={{
                  transform: `translateX(calc(-50% + ${offset * 28}px)) rotate(${offset * 4}deg)`,
                }}
              >
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-semibold uppercase tracking-label text-navy/40">
                    Pipeline Report
                  </p>
                  <span className="rounded-full bg-amber/15 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-label text-amber-600">
                    Sample
                  </span>
                </div>
                <p className="mt-4 font-tight text-xl font-semibold text-navy">
                  {page.title}
                </p>
                {index === 0 ? (
                  <div className="mt-4 space-y-2 text-sm text-navy/60">
                    <p>Prepared for: Your Business</p>
                    <p>Date: Sample</p>
                  </div>
                ) : null}
                {index === 1 ? (
                  <div className="mt-4 space-y-2">
                    <div className="h-2 rounded bg-navy/10" />
                    <div className="flex gap-2">
                      <div className="h-8 flex-1 rounded bg-red-100" />
                      <div className="h-8 flex-1 rounded bg-red-100" />
                    </div>
                    <div className="h-2 w-2/3 rounded bg-navy/10" />
                  </div>
                ) : null}
                {index === 2 ? (
                  <div className="mt-4 space-y-2">
                    {[80, 55, 35].map((w) => (
                      <div key={w} className="h-3 rounded bg-navy/5">
                        <div
                          className="h-3 rounded bg-amber/70"
                          style={{ width: `${w}%` }}
                        />
                      </div>
                    ))}
                    <p className="pt-2 text-[10px] uppercase tracking-label text-navy/40">
                      Build timeline · sample
                    </p>
                  </div>
                ) : null}
                <ul className="mt-4 space-y-1.5">
                  {page.lines.map((line) => (
                    <li key={line} className="text-xs text-navy/60">
                      {line}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
