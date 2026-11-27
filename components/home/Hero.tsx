"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, RefreshCw, UserRoundCheck } from "lucide-react";
import { CTAButton } from "@/components/shared/CTAButton";
import { Container } from "@/components/shared/Container";
import { WordStaggerHeading } from "@/components/shared/WordStaggerHeading";
import { BOOK_LINK } from "@/data/navigation";

const VALUE_STACK = [
  {
    icon: ClipboardCheck,
    label: "Qualified Applications",
    description:
      "Every application is scored against your criteria so your calendar fills with the right people.",
  },
  {
    icon: UserRoundCheck,
    label: "No-Show Recovery",
    description:
      "Reminders and follow-ups that bring booked prospects back to the call.",
  },
  {
    icon: RefreshCw,
    label: "Follow-Up That Never Stops",
    description:
      "Unsold and undecided prospects are nurtured automatically until they buy or say no.",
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
            text="Stop Losing High-Ticket Leads Between the Application and the Call."
            className="relative z-[1] max-w-5xl text-5xl text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            as="h1"
          />
        </div>

        <motion.p
          className="mt-8 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg lg:text-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Clophy builds done-for-you lead-to-call systems for coaches and
          consultants selling £3k+ programmes. Applications scored, calls
          booked, no-shows chased, every lead followed up.
        </motion.p>

        <motion.ul
          className="mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3"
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
                  <span className="block text-xs font-semibold uppercase tracking-label text-amber">
                    {item.label}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-white/85 sm:text-base">
                    {item.description}
                  </span>
                </span>
              </li>
            );
          })}
        </motion.ul>

        <motion.p
          className="mt-5 max-w-5xl text-xs leading-relaxed text-white sm:text-sm"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <em className="text-lg font-semibold text-amber">Your Guarantee:</em>{" "}
          If the system isn&apos;t live and working as scoped, I keep working at
          no extra cost until it is.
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
            Apply for Your Free Pipeline Assessment
          </CTAButton>
          <CTAButton
            href="/services"
            variant="secondary"
            size="lg"
            className="shrink-0"
          >
            How It Works
          </CTAButton>
        </motion.div>
      </Container>
    </section>
  );
}
