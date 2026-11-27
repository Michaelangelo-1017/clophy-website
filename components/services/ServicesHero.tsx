"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { AccentHeading } from "@/components/shared/AccentHeading";

type ServicesHeroProps = {
  portraitSrc?: string | null;
};

export function ServicesHero({ portraitSrc }: ServicesHeroProps) {
  return (
    <section className="bg-cream pb-16 pt-28 sm:pb-20 sm:pt-36">
      <Container size="wide" className="max-w-[1200px]">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-label text-navy/55">
              Services
            </p>
            <AccentHeading
              as="h1"
              before="The systems"
              accent="we build."
              className="mt-4 text-4xl sm:text-5xl lg:text-6xl"
            />
            <motion.p
              className="mt-5 max-w-md text-base text-navy/65 sm:text-lg"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              One entry point. Leads become booked, qualified calls.
            </motion.p>
          </div>
          {portraitSrc ? (
            <div className="relative mx-auto aspect-[5/4] w-full max-w-md overflow-hidden rounded-[1.75rem] border border-border shadow-card">
              <Image
                src={portraitSrc}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 420px"
                priority
              />
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
