"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, ClipboardList } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import {
  cardSpringUp,
  staggerContainer,
  VIEWPORT_ONCE,
} from "@/lib/animations";

const CARD = {
  title: "Free Pipeline Assessment",
  description:
    "A 30 minute call and a full written Pipeline Report showing where your leads leak, what it costs you each month, and exactly what to build to fix it. Yours to keep, whether you work with me or not.",
  cta: "Explore the assessment",
  href: "/services#pipeline-assessment",
};

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="bg-cream py-24 sm:py-28 lg:py-32">
      <Container size="wide">
        <SectionTitle
          label="What we do"
          heading="We build the systems that turn leads into booked calls."
        />

        <motion.div
          className="mt-16 max-w-3xl"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <motion.div variants={cardSpringUp}>
            <Link
              href={CARD.href}
              className="group relative block h-full overflow-hidden rounded-3xl bg-navy p-8 text-white transition-transform duration-300 hover:-translate-y-1 sm:p-10"
            >
              <div className="mb-12 flex items-start justify-between gap-6">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber text-ink">
                  <ClipboardList className="h-7 w-7" strokeWidth={1.6} />
                </div>
                <ArrowUpRight
                  className="h-7 w-7 text-white/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-amber"
                  strokeWidth={1.5}
                />
              </div>

              <h3 className="font-display text-3xl leading-[1.05] text-balance sm:text-4xl">
                {CARD.title}
              </h3>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                {CARD.description}
              </p>

              <div className="mt-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-label text-amber">
                {CARD.cta}
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
