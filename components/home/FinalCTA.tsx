"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { CTAButton } from "@/components/shared/CTAButton";
import { BOOK_LINK } from "@/data/navigation";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

type FinalCTAProps = {
  portraitSrc?: string | null;
};

export function FinalCTA({ portraitSrc }: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28">
      <Container size="wide" className="relative max-w-[1200px]">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <motion.h2
              className="max-w-2xl font-tight text-4xl font-semibold leading-[1.05] text-balance sm:text-5xl lg:text-6xl"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              Ready to stop{" "}
              <span className="text-amber">losing leads?</span>
            </motion.h2>
            <motion.p
              className="mt-4 max-w-xl text-base text-white/70 sm:text-lg"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              Apply free. I show you exactly where the pipeline leaks.
            </motion.p>
            <motion.div
              className="mt-8"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              <CTAButton href={BOOK_LINK.href} variant="amber" size="lg" withArrow>
                Apply for Your Free Pipeline Assessment
              </CTAButton>
            </motion.div>
          </div>

          {portraitSrc ? (
            <div className="relative mx-auto h-36 w-36 overflow-hidden rounded-full border-4 border-amber/50 sm:h-44 sm:w-44">
              <Image
                src={portraitSrc}
                alt="Michaelangelo Agbodike"
                fill
                className="object-cover"
                sizes="176px"
              />
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
