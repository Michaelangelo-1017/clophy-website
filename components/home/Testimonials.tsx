"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { TestimonialCard } from "@/components/home/TestimonialCard";
import { TESTIMONIALS } from "@/data/testimonials";
import {
  staggerContainer,
  cardSpringUp,
  VIEWPORT_ONCE,
} from "@/lib/animations";

export function Testimonials() {
  return (
    <section className="bg-cream py-20 sm:py-24 lg:py-28">
      <Container size="wide" className="max-w-[1200px]">
        <p className="text-[11px] font-semibold uppercase tracking-label text-navy/55">
          What clients say
        </p>
        <h2 className="mt-4 font-tight text-3xl font-semibold text-navy sm:text-4xl lg:text-5xl">
          What clients{" "}
          <span className="text-amber underline decoration-amber decoration-2 underline-offset-[0.18em]">
            say.
          </span>
        </h2>

        <motion.div
          className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          {TESTIMONIALS.map((t) => (
            <motion.div key={t.id} variants={cardSpringUp} className="h-full">
              <TestimonialCard testimonial={t} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
