"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { CONTACT_DETAILS } from "@/data/navigation";
import { WHO_I_WORK_WITH_ITEMS } from "@/data/services";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/animations";
import { cn } from "@/lib/utils";

type WhoIWorkWithProps = {
  /** dark: ink background (homepage) · light: cream (services) */
  tone?: "dark" | "light";
  className?: string;
};

export function WhoIWorkWith({
  tone = "light",
  className,
}: WhoIWorkWithProps) {
  const isDark = tone === "dark";

  return (
    <section
      id="who-i-work-with"
      className={cn(
        "py-24 sm:py-28 lg:py-32",
        isDark ? "bg-ink text-white" : "bg-cream text-ink",
        className,
      )}
    >
      <Container size="wide">
        <motion.p
          className="mb-6 text-xs font-semibold uppercase tracking-label text-amber"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          Who I work with
        </motion.p>

        <motion.h2
          className={cn(
            "max-w-3xl font-display text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl",
            isDark ? "text-white" : "text-ink",
          )}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          Built for established coaches and consultants.
        </motion.h2>

        <motion.p
          className={cn(
            "mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl",
            isDark ? "text-white/75" : "text-muted",
          )}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          transition={{ delay: 0.08 }}
        >
          I work with coaches and consultants who sell high-ticket programmes
          and already have a steady flow of leads or applications. If that&apos;s
          you, this is for you:
        </motion.p>

        <motion.ul
          className="mt-10 max-w-2xl space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {WHO_I_WORK_WITH_ITEMS.map((item) => (
            <motion.li
              key={item}
              variants={fadeUp}
              className="flex items-start gap-3 text-base leading-relaxed sm:text-lg"
            >
              <span
                className={cn(
                  "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
                  isDark ? "bg-amber text-ink" : "bg-navy text-white",
                )}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
              </span>
              <span className={isDark ? "text-white/90" : "text-body"}>
                {item}
              </span>
            </motion.li>
          ))}
        </motion.ul>

        <motion.p
          className={cn(
            "mt-10 max-w-2xl text-base leading-relaxed sm:text-lg",
            isDark ? "text-white/65" : "text-muted",
          )}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          transition={{ delay: 0.15 }}
        >
          Not there yet? This isn&apos;t the right fit for now. Follow the journey
          on{" "}
          <Link
            href={CONTACT_DETAILS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber underline-offset-4 hover:underline"
          >
            YouTube
          </Link>{" "}
          and come back when it is.
        </motion.p>
      </Container>
    </section>
  );
}
