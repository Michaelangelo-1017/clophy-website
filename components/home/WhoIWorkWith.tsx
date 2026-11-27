"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { CONTACT_DETAILS } from "@/data/navigation";
import { WHO_CHIPS } from "@/data/visuals";

export function WhoIWorkWith() {
  return (
    <section id="who-i-work-with" className="bg-cream py-20 sm:py-24">
      <Container size="wide" className="max-w-[1200px]">
        <p className="text-[11px] font-semibold uppercase tracking-label text-navy/55">
          Who I work with
        </p>
        <h2 className="mt-4 max-w-3xl font-tight text-3xl font-semibold leading-[1.05] text-navy sm:text-4xl lg:text-5xl">
          Built for established{" "}
          <span className="text-amber underline decoration-amber decoration-2 underline-offset-[0.18em]">
            coaches and consultants.
          </span>
        </h2>

        <div className="mt-10 rounded-[1.75rem] border border-border bg-white p-6 shadow-card sm:p-8">
          <ul className="grid gap-4 sm:grid-cols-2">
            {WHO_CHIPS.map((chip) => (
              <li key={chip.id} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber text-ink">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-navy">
                    {chip.title}
                  </span>
                  <span className="mt-0.5 block text-sm text-navy/60">
                    {chip.line}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 max-w-xl text-sm text-navy/55">
          Not there yet? Follow on{" "}
          <Link
            href={CONTACT_DETAILS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-navy underline-offset-4 hover:underline"
          >
            YouTube
          </Link>{" "}
          and come back when it is.
        </p>
      </Container>
    </section>
  );
}
