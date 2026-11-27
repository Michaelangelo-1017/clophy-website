"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CTAButton } from "@/components/shared/CTAButton";
import { Container } from "@/components/shared/Container";
import { AccentHeading } from "@/components/shared/AccentHeading";
import { BOOK_LINK } from "@/data/navigation";
import { cn } from "@/lib/utils";

const NOTICES = [
  "New application scored 92",
  "Call booked, Thursday 2:00pm",
  "Reminder sent",
  "Client signed",
] as const;

type HeroProps = {
  portraitSrc: string | null;
};

export function Hero({ portraitSrc }: HeroProps) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % NOTICES.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <section className="relative overflow-hidden bg-cream pb-16 pt-28 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40">
      <Container size="wide" className="max-w-[1200px]">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <AccentHeading
              as="h1"
              before="Stop Losing High-Ticket Leads"
              accent="Between the Application and the Call."
              className="text-4xl sm:text-5xl lg:text-[3.4rem] xl:text-[3.75rem]"
            />
            <p className="mt-6 max-w-md text-base leading-relaxed text-navy/70 sm:text-lg">
              Done-for-you lead-to-call systems for coaches selling £3k+ programmes.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <CTAButton href={BOOK_LINK.href} variant="amber" size="lg" withArrow>
                Apply for Your Free Pipeline Assessment
              </CTAButton>
              <CTAButton href="/services" variant="secondary" size="lg">
                How It Works
              </CTAButton>
            </div>
            <p className="mt-5 text-sm text-navy/60">
              <span className="font-semibold text-navy">Your Guarantee:</span>{" "}
              Live as scoped, or I keep working free.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              className={cn(
                "relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-navy/5 shadow-card-lg",
                !portraitSrc && "bg-gradient-to-br from-navy/10 to-amber/10",
              )}
            >
              {portraitSrc ? (
                <Image
                  src={portraitSrc}
                  alt="Michaelangelo Agbodike, founder of Clophy"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 90vw, 480px"
                  priority
                />
              ) : null}
            </div>

            <div className="pointer-events-none absolute inset-x-3 bottom-4 top-auto space-y-2 sm:inset-x-auto sm:bottom-8 sm:-left-4 sm:right-auto sm:w-56 lg:-left-8">
              {NOTICES.map((notice, index) => (
                <motion.div
                  key={notice}
                  className={cn(
                    "rounded-2xl border border-border bg-white/95 px-3 py-2.5 shadow-card backdrop-blur",
                    index !== active && "hidden sm:block sm:opacity-40",
                  )}
                  animate={
                    reduceMotion
                      ? undefined
                      : {
                          opacity: index === active ? 1 : 0.35,
                          y: index === active ? 0 : 4,
                        }
                  }
                  transition={{ duration: 0.35 }}
                  aria-hidden={index !== active}
                >
                  <p className="text-[9px] font-semibold uppercase tracking-label text-amber">
                    Example
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-navy">
                    {notice}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
