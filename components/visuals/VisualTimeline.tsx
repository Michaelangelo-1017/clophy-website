"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { CTAButton } from "@/components/shared/CTAButton";
import {
  COMPLETED_MILESTONES,
  type CompletedMilestone,
} from "@/data/milestones";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";
import { cn } from "@/lib/utils";

type VisualTimelineProps = {
  limit?: number;
  showAboutLink?: boolean;
  className?: string;
};

export function VisualTimeline({
  limit,
  showAboutLink = false,
  className,
}: VisualTimelineProps) {
  const items: CompletedMilestone[] = limit
    ? COMPLETED_MILESTONES.slice(0, limit)
    : COMPLETED_MILESTONES;

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-navy py-20 text-white sm:py-24",
        className,
      )}
    >
      <Container size="wide">
        <motion.h2
          className="font-display text-4xl text-balance sm:text-5xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          The journey so far.
        </motion.h2>

        <ol className="mt-10 flex flex-col gap-4 md:flex-row md:gap-0 md:overflow-x-auto md:pb-2">
          {items.map((item, index) => (
            <li
              key={item.id}
              className="relative flex md:w-48 md:shrink-0 md:flex-col"
            >
              <div className="flex flex-col items-center md:w-full md:flex-row md:items-center">
                <span className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-amber bg-amber text-[10px] font-semibold text-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index < items.length - 1 ? (
                  <>
                    <span
                      className="my-1 h-6 w-px bg-amber/40 md:hidden"
                      aria-hidden
                    />
                    <span
                      className="ml-2 hidden h-px flex-1 bg-amber/40 md:block"
                      aria-hidden
                    />
                  </>
                ) : null}
              </div>
              <div className="ml-4 md:ml-0 md:mt-4 md:pr-4">
                <p className="text-[10px] font-semibold uppercase tracking-label text-white/45">
                  {item.shortDate}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {item.title}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {showAboutLink ? (
          <div className="mt-10">
            <CTAButton href="/about" variant="secondary" withArrow>
              See the full journey
            </CTAButton>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
