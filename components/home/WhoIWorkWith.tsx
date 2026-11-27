"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { IconChip } from "@/components/visuals/IconCard";
import { getVisualIcon } from "@/components/visuals/icons";
import { CONTACT_DETAILS } from "@/data/navigation";
import { WHO_CHIPS } from "@/data/visuals";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";
import { cn } from "@/lib/utils";

type WhoIWorkWithProps = {
  tone?: "dark" | "light";
  className?: string;
};

export function WhoIWorkWith({
  tone = "dark",
  className,
}: WhoIWorkWithProps) {
  const isDark = tone === "dark";

  return (
    <section
      id="who-i-work-with"
      className={cn(
        "py-20 sm:py-24",
        isDark ? "bg-ink text-white" : "bg-cream text-ink",
        className,
      )}
    >
      <Container size="wide">
        <motion.p
          className="mb-4 text-xs font-semibold uppercase tracking-label text-amber"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          Who I work with
        </motion.p>
        <motion.h2
          className={cn(
            "max-w-3xl font-display text-4xl leading-[1.05] text-balance sm:text-5xl",
            isDark ? "text-white" : "text-ink",
          )}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          Built for established coaches and consultants.
        </motion.h2>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {WHO_CHIPS.map((chip) => (
            <IconChip
              key={chip.id}
              icon={getVisualIcon(chip.icon)}
              title={chip.title}
              line={chip.line}
              tone={isDark ? "dark" : "light"}
            />
          ))}
        </div>

        <p
          className={cn(
            "mt-8 max-w-xl text-sm sm:text-base",
            isDark ? "text-white/60" : "text-muted",
          )}
        >
          Not there yet? Follow on{" "}
          <Link
            href={CONTACT_DETAILS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber underline-offset-4 hover:underline"
          >
            YouTube
          </Link>{" "}
          and come back when it is.
        </p>
      </Container>
    </section>
  );
}
