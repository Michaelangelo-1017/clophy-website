"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { CTAButton } from "@/components/shared/CTAButton";
import { IconCard } from "@/components/visuals/IconCard";
import {
  PipelineJourney,
  highlightPipelineNode,
} from "@/components/visuals/PipelineJourney";
import { getVisualIcon } from "@/components/visuals/icons";
import { BOOK_LINK } from "@/data/navigation";
import { BUILD_TIMELINE, LEAD_MODULES } from "@/data/visuals";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

export function LeadToCallSystem() {
  const [activeModule, setActiveModule] = useState<string | null>(null);

  return (
    <>
      <section
        id="lead-to-call-system"
        className="bg-ink py-20 text-white sm:py-24"
      >
        <Container size="wide">
          <motion.p
            className="mb-4 text-xs font-semibold uppercase tracking-label text-amber"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            The Lead-to-Call System
          </motion.p>
          <motion.h2
            className="max-w-3xl font-display text-4xl text-balance sm:text-5xl"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            Six modules. One pipeline.
          </motion.h2>
          <motion.p
            className="mt-4 max-w-xl text-base text-white/70"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            Scoped and quoted after your Pipeline Report.
          </motion.p>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LEAD_MODULES.map((mod) => (
              <IconCard
                key={mod.id}
                icon={getVisualIcon(mod.icon)}
                title={mod.title}
                line={mod.line}
                active={activeModule === mod.id}
                onActivate={() => {
                  setActiveModule(mod.id);
                  highlightPipelineNode(mod.nodeId);
                }}
              />
            ))}
          </div>
        </Container>
      </section>

      <PipelineJourney
        heading="Hover a module to see its pipeline node."
        compact
      />

      <section className="bg-navy py-20 text-white sm:py-24">
        <Container size="wide">
          <motion.h2
            className="font-display text-4xl text-balance sm:text-5xl"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            Build and install.
          </motion.h2>
          <p className="mt-3 text-amber text-sm font-semibold uppercase tracking-label">
            {BUILD_TIMELINE.label}
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {BUILD_TIMELINE.items.map((item) => (
              <IconCard
                key={item.id}
                icon={getVisualIcon(item.icon)}
                title={item.title}
                line={item.line}
              />
            ))}
          </div>

          <div className="mt-10">
            <CTAButton href={BOOK_LINK.href} variant="amber" size="lg" withArrow>
              Apply for Your Free Pipeline Assessment
            </CTAButton>
          </div>
        </Container>
      </section>
    </>
  );
}
