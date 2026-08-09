"use client";

import { motion } from "framer-motion";
import { PhoneMissed, FileText, Receipt } from "lucide-react";
import { CTAButton } from "@/components/shared/CTAButton";
import { Container } from "@/components/shared/Container";
import { WordStaggerHeading } from "@/components/shared/WordStaggerHeading";
import { BOOK_LINK } from "@/data/navigation";

const VALUE_STACK = [
  {
    icon: PhoneMissed,
    label: "Missed Call & Enquiry Capture",
    description:
      "Never lose a lead to a competitor because you couldn't pick up.",
  },
  {
    icon: FileText,
    label: "Quote Follow Up Automation",
    description: "Nothing goes cold because you forgot to chase it.",
  },
  {
    icon: Receipt,
    label: "Invoice & Payment Reminders",
    description: "Get paid without the awkward follow-up call.",
  },
] as const;

export function Hero() {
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
        className="relative z-10 pt-36 sm:pt-44 pb-24 sm:pb-32 lg:pt-56 lg:pb-40"
      >
        <motion.p
          className="text-xs uppercase tracking-label font-semibold text-amber mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          Founding rate, first 5 clients only
        </motion.p>

        <div className="relative">
          <div
            className="pointer-events-none absolute -left-[18%] -right-[10%] -top-[12%] -bottom-[38%] md:-bottom-[28%]"
            style={{
              background:
                "radial-gradient(ellipse 82% 72% at 42% 38%, rgba(38, 62, 118, 0.28) 0%, rgba(17, 17, 17, 0) 68%)",
            }}
            aria-hidden="true"
          />
          <WordStaggerHeading
            text="Get 8 Hours a Week Back. Worth £17,000 a Year."
            className="relative z-[1] text-white text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] max-w-5xl"
            as="h1"
          />
        </div>

        <motion.p
          className="mt-8 max-w-2xl text-base sm:text-lg lg:text-xl text-white/95 leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          The 8-Hour Recovery System automates the admin that eats trades and
          contractor businesses alive: missed calls, unanswered quotes, and
          invoice chasing. Built for you, installed and live in 7 to 14 working
          days. You get a free written report before you commit to anything, so
          you&apos;ll know exactly how many hours it could give back before you
          spend a penny.
        </motion.p>

        <motion.ul
          className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {VALUE_STACK.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label} className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber text-ink">
                  <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-label font-semibold text-amber">
                    {item.label}
                  </span>
                  <span className="mt-2 block text-sm sm:text-base text-white/85 leading-relaxed">
                    {item.description}
                  </span>
                </span>
              </li>
            );
          })}
        </motion.ul>

        <motion.p
          className="mt-5 max-w-2xl text-xs sm:text-sm text-white leading-relaxed"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <em className="font-semibold text-amber text-lg">What You Are Guaranteed:</em> if the free report doesn&apos;t show you real
          hours back, there&apos;s no obligation to go further. If we build it,
          I&apos;ll keep refining it until it does, at no extra charge.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <CTAButton
            href={BOOK_LINK.href}
            variant="amber"
            size="lg"
            withArrow
            className="shrink-0"
          >
            Book Your Free Assessment Call
          </CTAButton>
          <CTAButton
            href="/services"
            variant="secondary"
            size="lg"
            className="shrink-0"
          >
            See what&apos;s included
          </CTAButton>
        </motion.div>
      </Container>
    </section>
  );
}
