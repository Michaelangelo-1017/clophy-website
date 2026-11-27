"use client";

import { useEffect } from "react";
import { TALLY_EMBED_URL } from "@/data/services";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    Tally?: {
      loadEmbeds: () => void;
    };
  }
}

type TallyEmbedProps = {
  className?: string;
  title?: string;
};

const TALLY_WIDGET_SRC = "https://tally.so/widgets/embed.js";

/**
 * Inline Tally form embed. Calendar booking happens on Tally's thank-you page.
 */
export function TallyEmbed({
  className,
  title = "Apply for Your Free Pipeline Assessment",
}: TallyEmbedProps) {
  useEffect(() => {
    const load = () => {
      if (typeof window.Tally !== "undefined") {
        window.Tally.loadEmbeds();
        return;
      }

      // Fallback if the widget failed to expose window.Tally
      document
        .querySelectorAll<HTMLIFrameElement>("iframe[data-tally-src]:not([src])")
        .forEach((iframe) => {
          iframe.src = iframe.dataset.tallySrc ?? "";
        });
    };

    if (typeof window.Tally !== "undefined") {
      load();
      return;
    }

    if (document.querySelector(`script[src="${TALLY_WIDGET_SRC}"]`) === null) {
      const script = document.createElement("script");
      script.src = TALLY_WIDGET_SRC;
      script.onload = load;
      script.onerror = load;
      document.body.appendChild(script);
      return;
    }

    // Script tag exists but may still be loading
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${TALLY_WIDGET_SRC}"]`,
    );
    if (existing) {
      existing.addEventListener("load", load);
      // If it already finished, load immediately as a fallback
      load();
    }
  }, []);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-3xl border border-white/10 bg-white shadow-card-lg",
        className,
      )}
    >
      <iframe
        data-tally-src={TALLY_EMBED_URL}
        loading="lazy"
        width="100%"
        height={420}
        frameBorder={0}
        marginHeight={0}
        marginWidth={0}
        title={title}
        className="block w-full border-0"
      />
    </div>
  );
}
