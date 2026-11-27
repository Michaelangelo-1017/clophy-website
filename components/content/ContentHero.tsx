"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { WordStaggerHeading } from "@/components/shared/WordStaggerHeading";
import { CTAButton } from "../shared/CTAButton";
import { BUILT_ON_SIGNAL_LINK, CONTACT_DETAILS } from "@/data/navigation";

export function ContentHero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 hero-gradient" aria-hidden="true" />
      <div className="absolute inset-0 noise-overlay" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink/60"
        aria-hidden="true"
      />

      <Container
        size="wide"
        className="relative z-10 pb-16 pt-36 sm:pb-24 sm:pt-44 lg:pt-52"
      >
        <motion.p
          className="mb-6 text-xs font-semibold uppercase tracking-label text-amber"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Built On Signal
        </motion.p>

        <WordStaggerHeading
          text="Want to live your dream life?"
          className="max-w-4xl text-5xl text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
          as="h1"
        />

        <motion.p
          className="mt-8 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 1.05,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          Join me on my journey as I build my business and interview other entrepreneurs to learn how they&apos;re currently building their dream lives.
        </motion.p>
        <motion.div
          className="mt-10 flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.55, ease: [0.22, 1, 0.36, 1] }}
        >
        <CTAButton
            href={BUILT_ON_SIGNAL_LINK.href}
            variant="amber"
            size="lg"
            withArrow
            className="shrink-0"
          >
            {BUILT_ON_SIGNAL_LINK.label}
        </CTAButton>
        <CTAButton
            href={CONTACT_DETAILS.youtube}
            variant="secondary"
            size="lg"
            className="shrink-0"
            withArrow
          >
            Join the Journey
          </CTAButton>
        </motion.div>
      </Container>

      <div className="relative z-10">
        <svg
          className="block h-12 w-full text-cream sm:h-16"
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,30 C300,55 600,5 900,30 C1050,42 1150,55 1200,55 L1200,60 L0,60 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
