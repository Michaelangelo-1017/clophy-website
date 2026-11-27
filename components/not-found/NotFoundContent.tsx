"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { CTAButton } from "@/components/shared/CTAButton";
import { WordStaggerHeading } from "@/components/shared/WordStaggerHeading";
import { BOOK_LINK } from "@/data/navigation";

export function NotFoundContent() {
  return (
    <section className="relative isolate flex min-h-[calc(100vh-5rem)] items-center overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 hero-gradient opacity-90" aria-hidden="true" />
      <div className="absolute inset-0 noise-overlay" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/40 to-ink"
        aria-hidden="true"
      />

      <Container size="wide" className="relative z-10 pb-20 pt-32 sm:pb-28 sm:pt-40 lg:pt-44">
        <motion.p
          className="pointer-events-none absolute left-5 top-24 select-none font-display text-[clamp(8rem,28vw,18rem)] leading-none text-white/[0.06] sm:left-6 sm:top-28 lg:left-8"
          aria-hidden="true"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          404
        </motion.p>

        <motion.p
          className="relative mb-6 text-xs font-semibold uppercase tracking-label text-amber"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          Clophy
        </motion.p>

        <WordStaggerHeading
          text="This page doesn't exist"
          className="relative max-w-4xl text-5xl text-white sm:text-6xl lg:text-7xl xl:text-[5rem]"
          as="h1"
        />

        <motion.p
          className="relative mt-8 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          The link may be broken, or the page may have moved. Head home or
          apply for a Free Pipeline Assessment.
        </motion.p>

        <motion.div
          className="relative mt-10 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: 1.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <CTAButton href="/" variant="amber" size="lg" withArrow>
            Back to home
          </CTAButton>
          <CTAButton href={BOOK_LINK.href} variant="secondary" size="lg">
            Free Pipeline Assessment
          </CTAButton>
        </motion.div>
      </Container>
    </section>
  );
}
