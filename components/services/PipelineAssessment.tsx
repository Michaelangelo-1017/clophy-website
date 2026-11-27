"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { FadeInView } from "@/components/shared/FadeInView";
import { PIPELINE_REPORT_ITEMS } from "@/data/services";
import { VIEWPORT_ONCE, fadeUp } from "@/lib/animations";

export function PipelineAssessment() {
  return (
    <section
      id="pipeline-assessment"
      className="relative overflow-hidden bg-navy py-24 text-white sm:py-28 lg:py-32"
    >
      <div
        className="absolute -right-20 -top-32 h-[40rem] w-[40rem] rounded-full bg-amber/10 blur-3xl"
        aria-hidden="true"
      />

      <Container size="wide" className="relative">
        <FadeInView>
          <p className="mb-6 text-xs font-semibold uppercase tracking-label text-amber">
            Service one
          </p>
        </FadeInView>

        <motion.h2
          className="max-w-4xl font-display text-5xl leading-[1.02] text-balance text-white sm:text-6xl lg:text-7xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          Free Pipeline Assessment
        </motion.h2>

        <motion.p
          className="mt-8 max-w-3xl text-lg leading-relaxed text-white/80 sm:text-xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          transition={{ delay: 0.1 }}
        >
          A 30 minute call where I learn how leads currently reach you and what
          happens to them. Within 3 working days I send you a full written
          Pipeline Report. It maps where leads leak, estimates what that costs
          you per month, and sets out the exact system to build, with scope and
          timeline. The report is yours to keep. Use it with me, or hand it to
          anyone else who can build it.
        </motion.p>

        <motion.h3
          className="mt-16 font-display text-2xl text-white sm:text-3xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          What&apos;s in your Pipeline Report
        </motion.h3>

        <motion.ol
          className="mt-8 max-w-2xl space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {PIPELINE_REPORT_ITEMS.map((item, index) => (
            <motion.li
              key={item}
              variants={fadeUp}
              className="flex items-start gap-4 text-base leading-relaxed text-white/80 sm:text-lg"
            >
              <span className="font-display text-2xl leading-none text-amber/80">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </motion.li>
          ))}
        </motion.ol>
      </Container>
    </section>
  );
}
