"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { FadeInView } from "@/components/shared/FadeInView";
import { CTAButton } from "@/components/shared/CTAButton";
import { BOOK_LINK } from "@/data/navigation";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";

const PARAGRAPHS = [
  "Coaches and consultants are some of the hardest working people in the world, and they actively help other people grow.",
  "I'm the community manager of School of Hard Knocks, one of the largest communities of entrepreneurs in the world. I lead over 5,000 entrepreneurs from different backgrounds and cultures, and I've spoken with thousands of them.",
  "A lot of them were coaches, and almost all of them were stuck on the same thing. They wanted to turn leads into booked calls, and booked calls into revenue. But the day-to-day work behind it was so tedious and manual that it ate their week.",
  "So I started helping some of them in my own time. One went from not knowing how to create a landing page to hosting their first webinar. Plenty of others came on my podcast to share their story, so the next person could learn from it.",
  "The pattern never changed. They were spending way too much time turning a lead into a client.",
  "So I built a done-for-you system that automates your pipeline. A lead comes in, gets booked, gets followed up, and becomes a client, without you lifting a finger.",
  "If that's the problem you're dealing with, let's look at your pipeline together. The assessment is free.",
];

export function FullOriginStory() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-32 lg:py-40">
      <div
        className="absolute -left-20 -top-32 h-[36rem] w-[36rem] rounded-full bg-navy/40 opacity-60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 -right-20 h-[36rem] w-[36rem] rounded-full bg-amber/10 blur-3xl"
        aria-hidden="true"
      />

      <Container size="wide" className="relative">
        <FadeInView>
          <p className="mb-8 text-xs font-semibold uppercase tracking-label text-amber">
            Why coaches and consultants
          </p>
        </FadeInView>

        <motion.div
          className="mt-4 max-w-3xl space-y-7 text-lg leading-relaxed text-white/80 sm:text-xl"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {PARAGRAPHS.map((paragraph, index) => (
            <motion.p
              key={paragraph.slice(0, 40)}
              variants={fadeUp}
              className={
                index === PARAGRAPHS.length - 1 || index === PARAGRAPHS.length - 2
                  ? "text-white"
                  : undefined
              }
            >
              {paragraph}
            </motion.p>
          ))}
        </motion.div>

        <FadeInView className="mt-12">
          <CTAButton href={BOOK_LINK.href} variant="amber" size="lg" withArrow>
            Apply for Your Free Pipeline Assessment
          </CTAButton>
        </FadeInView>
      </Container>
    </section>
  );
}
