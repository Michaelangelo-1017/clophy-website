"use client";

import { motion } from "framer-motion";
import { CTAButton } from "@/components/shared/CTAButton";
import { Container } from "@/components/shared/Container";
import { WordStaggerHeading } from "@/components/shared/WordStaggerHeading";
import { IconChip } from "@/components/visuals/IconCard";
import { MiniPipeline } from "@/components/visuals/MiniPipeline";
import { getVisualIcon } from "@/components/visuals/icons";
import { BOOK_LINK } from "@/data/navigation";
import { HERO_CHIPS } from "@/data/visuals";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 hero-gradient" aria-hidden="true" />
      <div className="absolute inset-0 noise-overlay" aria-hidden="true" />

      <Container
        size="wide"
        className="relative z-10 pb-20 pt-36 sm:pb-28 sm:pt-44 lg:pb-32 lg:pt-52"
      >
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <WordStaggerHeading
              text="Stop Losing High-Ticket Leads Between the Application and the Call."
              className="max-w-4xl text-4xl text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
              as="h1"
            />

            <motion.p
              className="mt-6 max-w-2xl text-base text-white/80 sm:text-lg"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.05 }}
            >
              Done-for-you lead-to-call systems for coaches selling £3k+ programmes.
            </motion.p>

            <motion.div
              className="mt-6"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 1.15 }}
            >
              <MiniPipeline />
            </motion.div>
          </div>

          <motion.div
            className="grid gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.25 }}
          >
            {HERO_CHIPS.map((chip) => (
              <IconChip
                key={chip.id}
                icon={getVisualIcon(chip.icon)}
                title={chip.title}
                line={chip.line}
              />
            ))}
          </motion.div>
        </div>

        <motion.div
          className="mt-8 inline-flex items-center rounded-full border border-amber/40 bg-amber/10 px-4 py-2 text-sm text-amber"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.35 }}
        >
          <span className="font-semibold">Your Guarantee:</span>
          <span className="ml-2 text-white/80">
            Live as scoped, or I keep working free.
          </span>
        </motion.div>

        <motion.div
          className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 1.45 }}
        >
          <CTAButton href={BOOK_LINK.href} variant="amber" size="lg" withArrow>
            Apply for Your Free Pipeline Assessment
          </CTAButton>
          <CTAButton href="/services" variant="secondary" size="lg">
            How It Works
          </CTAButton>
        </motion.div>
      </Container>
    </section>
  );
}
