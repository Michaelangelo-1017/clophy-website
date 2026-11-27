"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { CTAButton } from "@/components/shared/CTAButton";
import { BOOK_LINK } from "@/data/navigation";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white sm:py-32 lg:py-40">
      <div
        className="absolute -left-20 -top-32 h-[40rem] w-[40rem] rounded-full bg-amber/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -right-20 h-[40rem] w-[40rem] rounded-full bg-amber/10 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative text-center">
        <motion.h2
          className="font-display text-5xl leading-[1.05] text-balance text-white sm:text-6xl lg:text-7xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          Ready to stop losing leads?
        </motion.h2>
        <motion.p
          className="mx-auto mt-6 max-w-2xl text-lg text-white/75 sm:text-xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          transition={{ delay: 0.1 }}
        >
          Apply for a free pipeline assessment and I will show you exactly where
          your pipeline is leaking.
        </motion.p>
        <motion.div
          className="mt-10 flex justify-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          transition={{ delay: 0.2 }}
        >
          <CTAButton href={BOOK_LINK.href} variant="amber" size="lg" withArrow>
            Apply for Your Free Pipeline Assessment
          </CTAButton>
        </motion.div>
      </Container>
    </section>
  );
}
