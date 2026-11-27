"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { IconCard } from "@/components/visuals/IconCard";
import { ReportPreview } from "@/components/visuals/ReportPreview";
import { getVisualIcon } from "@/components/visuals/icons";
import { ASSESSMENT_STEPS, REPORT_ICON_CARDS } from "@/data/visuals";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

export function PipelineAssessment() {
  return (
    <>
      <section
        id="pipeline-assessment"
        className="relative overflow-hidden bg-navy py-20 text-white sm:py-24"
      >
        <Container size="wide">
          <motion.p
            className="mb-4 text-xs font-semibold uppercase tracking-label text-amber"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            Free Pipeline Assessment
          </motion.p>
          <motion.h2
            className="max-w-3xl font-display text-4xl text-balance sm:text-5xl"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            Apply. Call. Report.
          </motion.h2>
          <motion.p
            className="mt-4 max-w-xl text-base text-white/70"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            A free written Pipeline Report, yours to keep.
          </motion.p>

          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {ASSESSMENT_STEPS.map((step, index) => {
              const Icon = getVisualIcon(step.icon);
              return (
                <motion.li
                  key={step.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-ink/40 p-5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber text-ink">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <p className="mt-4 text-sm font-semibold text-white">
                    {step.title}
                  </p>
                  <p className="mt-1.5 text-sm text-white/65">{step.line}</p>
                  {step.timing ? (
                    <p className="mt-3 text-[10px] font-semibold uppercase tracking-label text-amber">
                      {step.timing}
                    </p>
                  ) : null}
                </motion.li>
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
              />
            ))}
          </div>
        </Container>
      </section>

      <ReportPreview showHeading={false} className="pt-4" />
    </>
  );
}
