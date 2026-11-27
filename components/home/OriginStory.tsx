"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { FadeInView } from "@/components/shared/FadeInView";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

const PARAGRAPHS = [
  "Coaches and consultants are some of the hardest working people in the world, and they actively help other people grow.",
  "I'm the community manager of School of Hard Knocks, one of the largest communities of entrepreneurs in the world. I lead over 5,000 of them, and I've spoken with thousands.",
  "I kept hearing the same thing. They had the leads. They wanted the booked calls. But everything in between was manual. Replying, scheduling, reminding, chasing. It was so tedious it became a job on its own.",
  "So I started helping some of them in my own time. One went from not knowing how to build a landing page to hosting their first webinar. Others came on my podcast to share their story.",
  "Every time, it was the same problem. Too much time spent turning a lead into a booked call, and a booked call into a paying client.",
  "So I built a done-for-you system that does it for you. A lead comes in and becomes a client, and you don't have to lift a finger.",
];

export function OriginStory() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-32 lg:py-40">
      <div
        className="absolute -right-20 -top-32 h-[40rem] w-[40rem] rounded-full bg-navy/30 opacity-60 blur-3xl"
        aria-hidden="true"
      />

      <Container size="wide" className="relative">
        <FadeInView>
          <p className="mb-8 text-xs font-semibold uppercase tracking-label text-amber">
            Why coaches and consultants
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <motion.div
              className="max-w-2xl space-y-6 text-lg leading-relaxed text-white/80 sm:text-xl"
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.14 } },
              }}
            >
              {PARAGRAPHS.map((paragraph, index) => (
                <motion.p
                  key={paragraph.slice(0, 40)}
                  variants={fadeUp}
                  className={index === PARAGRAPHS.length - 1 ? "text-white" : undefined}
                >
                  {paragraph}
                </motion.p>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <ImageReveal className="aspect-[4/5] rounded-3xl border-2 border-amber-500 bg-navy/40">
              <Image
                src="/images/founder.jpg"
                alt="Michaelangelo Agbodike, founder of Clophy"
                fill
                className="rounded-3xl object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 38vw"
                priority={false}
              />
            </ImageReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
