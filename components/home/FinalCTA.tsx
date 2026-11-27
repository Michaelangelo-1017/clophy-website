"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { CTAButton } from "@/components/shared/CTAButton";
import { BOOK_LINK } from "@/data/navigation";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28">
      <div
        className="absolute -left-20 -top-32 h-[40rem] w-[40rem] rounded-full bg-amber/15 blur-3xl"
        aria-hidden
      />
      <Container className="relative text-center">
        <motion.h2
          className="font-display text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          Ready to stop losing leads?
        </motion.h2>
        <motion.p
          className="mx-auto mt-4 max-w-xl text-base text-white/70 sm:text-lg"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          Apply free. I show you exactly where the pipeline leaks.
        </motion.p>
        <motion.div
          className="mt-8 flex justify-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <CTAButton href={BOOK_LINK.href} variant="amber" size="lg" withArrow>
            Apply for Your Free Pipeline Assessment
          </CTAButton>
        </motion.div>
      </Container>
    </section>
  );
}
