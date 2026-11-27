"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { GoogleIcon } from "@/components/shared/BrandIcons";
import {
  TESTIMONIAL_PREVIEW_CHARS,
  type Testimonial,
} from "@/data/testimonials";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

function truncateBody(body: string, limit: number): {
  preview: string;
  truncated: boolean;
} {
  if (body.length <= limit) {
    return { preview: body, truncated: false };
  }

  const slice = body.slice(0, limit);
  const lastSpace = slice.lastIndexOf(" ");
  const preview = (
    lastSpace > 40 ? slice.slice(0, lastSpace) : slice
  ).trimEnd();
  return { preview, truncated: true };
}

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const { preview, truncated } = truncateBody(
    testimonial.body,
    TESTIMONIAL_PREVIEW_CHARS,
  );
  const external = /^https?:\/\//i.test(testimonial.reviewLink);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const googleLinkClass =
    "absolute top-6 right-6 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white shadow-card transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber";

  return (
    <>
      <figure className="relative flex h-full min-h-[22rem] flex-col rounded-[1.75rem] border border-border bg-white p-8 shadow-card sm:p-10">
        {external ? (
          <a
            href={testimonial.reviewLink}
            target="_blank"
            rel="noopener noreferrer"
            className={googleLinkClass}
            aria-label={`Read ${testimonial.name}'s Google review`}
          >
            <GoogleIcon className="h-5 w-5" />
          </a>
        ) : (
          <Link
            href={testimonial.reviewLink}
            className={googleLinkClass}
            aria-label={`Read ${testimonial.name}'s Google review`}
          >
            <GoogleIcon className="h-5 w-5" />
          </Link>
        )}

        <span
          aria-hidden="true"
          className="font-tight text-6xl leading-none text-amber"
        >
          “
        </span>

        <blockquote className="mt-2 line-clamp-5 flex-1 font-tight text-xl leading-snug text-navy text-balance sm:text-2xl">
          <span>{preview}</span>
          {truncated ? (
            <>
              <span>… </span>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline text-base font-semibold text-amber underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
              >
                Read more
              </button>
            </>
          ) : null}
        </blockquote>

        <figcaption className="mt-8 flex items-center gap-3 border-t border-border pt-6">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy text-xs font-semibold text-white">
            {initials(testimonial.name)}
          </span>
          <span>
            <p className="text-sm font-semibold text-navy">{testimonial.name}</p>
            <p className="mt-0.5 text-xs uppercase tracking-label text-navy/45">
              {testimonial.company}
            </p>
          </span>
        </figcaption>
      </figure>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center p-5 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-navy/50 backdrop-blur-sm"
              aria-label="Close review"
              onClick={() => setOpen(false)}
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="relative z-10 flex max-h-[min(85vh,40rem)] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-border bg-white text-navy shadow-card-lg"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
            >
              <div className="flex shrink-0 items-start justify-between gap-4 px-8 pt-8 sm:px-10 sm:pt-10">
                <p
                  id={titleId}
                  className="text-xs font-semibold uppercase tracking-label text-amber"
                >
                  Full review
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-navy/60 transition hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-8 pb-8 pt-6 sm:px-10 sm:pb-10">
                <blockquote className="font-tight text-2xl leading-snug text-balance sm:text-3xl">
                  <span>“{testimonial.body}”</span>
                </blockquote>

                <div className="mt-8 border-t border-border pt-6">
                  <p className="text-sm font-semibold">{testimonial.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-label text-navy/45">
                    {testimonial.company}
                  </p>
                </div>

                {external ? (
                  <a
                    href={testimonial.reviewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy"
                  >
                    <GoogleIcon className="h-4 w-4" />
                    View on Google
                  </a>
                ) : (
                  <Link
                    href={testimonial.reviewLink}
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy"
                    onClick={() => setOpen(false)}
                  >
                    <GoogleIcon className="h-4 w-4" />
                    View on Google
                  </Link>
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
