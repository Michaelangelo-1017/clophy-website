"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { CTAButton } from "@/components/shared/CTAButton";
import { FadeInView } from "@/components/shared/FadeInView";
import { BOOK_LINK } from "@/data/navigation";
import {
  HOW_YOU_GET_YOUR_SYSTEM,
  LEAD_TO_CALL_SYSTEM,
  type ServiceCard,
} from "@/data/services";
import { VIEWPORT_ONCE, fadeUp } from "@/lib/animations";

function CardRow({ items }: { items: ServiceCard[] }) {
  return (
    <motion.ol
      className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } },
      }}
    >
      {items.map((item) => (
        <motion.li
          key={`${item.step}-${item.title}`}
          variants={fadeUp}
          className="rounded-3xl border border-border bg-white p-8 shadow-card sm:p-9"
        >
          <span className="font-display text-4xl leading-none text-amber">
            {item.step}
          </span>
          <h3 className="mt-5 font-display text-2xl text-ink text-balance sm:text-3xl">
            {item.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {item.description}
          </p>
        </motion.li>
      ))}
    </motion.ol>
  );
}

export function LeadToCallSystem() {
  return (
    <section
      id="lead-to-call-system"
      className="bg-cream py-24 sm:py-28 lg:py-32"
    >
      <Container size="wide">
        <FadeInView>
          <p className="mb-6 text-xs font-semibold uppercase tracking-label text-amber">
            Service two
          </p>
        </FadeInView>

        <motion.h2
          className="max-w-4xl font-display text-5xl leading-[1.02] text-balance text-ink sm:text-6xl lg:text-7xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          The Lead-to-Call System
        </motion.h2>

        <motion.p
          className="mt-8 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          transition={{ delay: 0.1 }}
        >
          If you want it built, I build it. A done-for-you system that runs your
          pipeline from application to booked call to follow-up. Investment is
          scoped and quoted after your Pipeline Report.
        </motion.p>

        <CardRow items={LEAD_TO_CALL_SYSTEM} />

        <motion.h3
          className="mt-20 font-display text-3xl leading-tight text-balance text-ink sm:text-4xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          How You Get Your System
        </motion.h3>

        <motion.ol
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {HOW_YOU_GET_YOUR_SYSTEM.map((item) => (
            <motion.li
              key={`${item.step}-${item.title}`}
              variants={fadeUp}
              className="rounded-3xl border border-border bg-white p-8 shadow-card sm:p-9"
            >
              <span className="font-display text-4xl leading-none text-amber">
                {item.step}
              </span>
              <h4 className="mt-5 font-display text-2xl text-ink text-balance sm:text-3xl">
                {item.title}
              </h4>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {item.description}
              </p>
            </motion.li>
          ))}
        </motion.ol>

        <motion.div
          className="mt-12"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          transition={{ delay: 0.15 }}
        >
          <CTAButton
            href={BOOK_LINK.href}
            variant="amber"
            size="lg"
            withArrow
            className="w-full sm:w-auto"
          >
            Apply for Your Free Pipeline Assessment
          </CTAButton>
        </motion.div>
      </Container>
    </section>
  );
}
