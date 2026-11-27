"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { WordStaggerHeading } from "@/components/shared/WordStaggerHeading";

export function ServicesHero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 hero-gradient" aria-hidden="true" />
      <div className="absolute inset-0 noise-overlay" aria-hidden="true" />

      <Container
        size="wide"
        className="relative z-10 pb-20 pt-36 sm:pb-24 sm:pt-44 lg:pt-52"
      >
        <motion.p
          className="mb-6 text-xs font-semibold uppercase tracking-label text-amber"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Services
        </motion.p>

        <WordStaggerHeading
          text="The systems we build."
          className="max-w-4xl text-5xl text-white sm:text-6xl lg:text-7xl"
          as="h1"
        />

        <motion.p
          className="mt-6 max-w-xl text-lg text-white/75"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.85 }}
        >
          One entry point. Leads become booked, qualified calls.
        </motion.p>
      </Container>
    </section>
  );
}
