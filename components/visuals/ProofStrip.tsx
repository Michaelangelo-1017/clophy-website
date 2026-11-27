"use client";

import Image from "next/image";
import Link from "next/link";
import { GoogleIcon } from "@/components/shared/BrandIcons";
import { Container } from "@/components/shared/Container";
import { cn } from "@/lib/utils";

export type ProofStripData = {
  communityLogo?: string | null;
  podcastCover?: string | null;
  googleReviewsHref?: string;
};

type ProofStripProps = {
  data: ProofStripData;
  className?: string;
};

export function ProofStrip({ data, className }: ProofStripProps) {
  const items: Array<{
    key: string;
    src?: string | null;
    label: string;
    href?: string;
  }> = [];

  if (data.communityLogo) {
    items.push({
      key: "community",
      src: data.communityLogo,
      label: "Community of 5,000+ entrepreneurs",
    });
  }
  if (data.podcastCover) {
    items.push({
      key: "podcast",
      src: data.podcastCover,
      label: "The podcast",
    });
  }
  if (data.googleReviewsHref) {
    items.push({
      key: "google",
      label: "Google reviews",
      href: data.googleReviewsHref,
    });
  }

  if (items.length === 0) return null;

  return (
    <section className={cn("border-y border-border bg-white py-8", className)}>
      <Container size="wide" className="max-w-[1200px]">
        <div className="flex flex-wrap items-center justify-center gap-8 sm:justify-between sm:gap-6">
          {items.map((item) =>
            item.href ? (
              <Link
                key={item.key}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy/70 transition hover:text-navy"
              >
                <GoogleIcon className="h-5 w-5" />
                {item.label}
              </Link>
            ) : (
              <div key={item.key} className="flex items-center gap-3">
                {item.src ? (
                  <div className="relative h-10 w-10 overflow-hidden rounded-lg border border-border bg-cream">
                    <Image
                      src={item.src}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                ) : null}
                <p className="text-sm font-semibold text-navy/70">{item.label}</p>
              </div>
            ),
          )}
        </div>
      </Container>
    </section>
  );
}
