"use client";

import { Container } from "@/components/shared/Container";
import { IconCard } from "@/components/visuals/IconCard";
import { ReportPreview } from "@/components/visuals/ReportPreview";
import { getVisualIcon } from "@/components/visuals/icons";
import { ASSESSMENT_STEPS, REPORT_ICON_CARDS } from "@/data/visuals";

export function PipelineAssessment() {
  return (
    <>
      <section
        id="pipeline-assessment"
        className="bg-cream py-20 sm:py-24"
      >
        <Container size="wide" className="max-w-[1200px]">
          <p className="text-[11px] font-semibold uppercase tracking-label text-navy/55">
            Free Pipeline Assessment
          </p>
          <h2 className="mt-4 font-tight text-3xl font-semibold text-navy sm:text-4xl">
            Apply. Call.{" "}
            <span className="text-amber underline decoration-amber decoration-2 underline-offset-[0.18em]">
              Report.
            </span>
          </h2>

          <ol className="mt-10 grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
            {ASSESSMENT_STEPS.map((step, index) => {
              const Icon = getVisualIcon(step.icon);
              return (
                <div key={step.id} className="contents">
                  <li className="rounded-[1.5rem] border border-border bg-white p-5 shadow-card">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </span>
                    <p className="mt-4 text-sm font-semibold text-navy">
                      {step.title}
                    </p>
                    <p className="mt-1.5 text-sm text-navy/60">{step.line}</p>
                    {step.timing ? (
                      <p className="mt-3 text-[10px] font-semibold uppercase tracking-label text-amber">
                        {step.timing}
                      </p>
                    ) : null}
                  </li>
                  {index < ASSESSMENT_STEPS.length - 1 ? (
                    <li
                      className="hidden text-center text-amber md:block"
                      aria-hidden
                    >
                      →
                    </li>
                  ) : null}
                </div>
              );
            })}
          </ol>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {REPORT_ICON_CARDS.map((card) => (
              <IconCard
                key={card.id}
                icon={getVisualIcon(card.icon)}
                title={card.title}
                line={card.line}
                tone="light"
              />
            ))}
          </div>
        </Container>
      </section>

      <ReportPreview showHeading={false} />
    </>
  );
}
