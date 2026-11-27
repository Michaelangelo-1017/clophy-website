"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { AccentHeading } from "@/components/shared/AccentHeading";

export function AboutHero() {
  return (
    <section className="bg-cream pb-12 pt-28 sm:pb-16 sm:pt-36">
      <Container size="wide" className="max-w-[1200px]">
        <motion.p
          className="mb-4 text-[11px] font-semibold uppercase tracking-label text-navy/55"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          About
        </motion.p>
        <AccentHeading
          as="h1"
          before="The person behind"
          accent="the systems."
          className="max-w-4xl text-4xl sm:text-5xl lg:text-6xl"
        />
        <motion.p
          className="mt-5 max-w-xl text-lg text-navy/65"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          Solo founder. Self-taught. Building in public.
        </motion.p>
      </Container>
    </section>
  );
}
