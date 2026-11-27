"use client";

import Image from "next/image";
import { Container } from "@/components/shared/Container";
import { FadeInView } from "@/components/shared/FadeInView";

type FounderProfileProps = {
  portraitSrc: string | null;
};

export function FounderProfile({ portraitSrc }: FounderProfileProps) {
  return (
    <section className="bg-cream py-20 sm:py-24">
      <Container size="wide" className="max-w-[1200px]">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <FadeInView>
            {portraitSrc ? (
              <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-border shadow-card-lg">
                <Image
                  src={portraitSrc}
                  alt="Michaelangelo Agbodike, founder of Clophy"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 90vw, 420px"
                  priority
                />
              </div>
            ) : (
              <div className="mx-auto aspect-[4/5] w-full max-w-md rounded-[2rem] border border-border bg-gradient-to-br from-navy/10 to-amber/10" />
            )}
          </FadeInView>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-label text-navy/55">
              The founder
            </p>
            <h2 className="mt-4 font-tight text-4xl font-semibold text-navy sm:text-5xl">
              Michaelangelo Agbodike
            </h2>
            <p className="mt-4 text-lg text-navy/70">
              Community manager, School of Hard Knocks.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
