"use client";

import { useEffect, useRef, useState } from "react";
import { Placeholder } from "@/components/shared/Placeholder";
import { isTodo, siteConfig, type Maybe } from "@/lib/site-config";

const DURATION_MS = 1600;

const { podcastGuests } = siteConfig;

const STATS: { value: Maybe<number>; label: string }[] = [
  {
    value: siteConfig.communityMembers,
    label: "Entrepreneurs in the community I manage.",
  },
  {
    value: siteConfig.podcastEpisodes,
    label: isTodo(podcastGuests)
      ? "Podcast episodes released."
      : `Podcast episodes released, and ${podcastGuests}+ guests interviewed.`,
  },
  { value: siteConfig.peopleHelped, label: "People helped." },
];

export function Stats() {
  const ref = useRef<HTMLElement>(null);
  // Starts at 1, the final numbers, so they show even if nothing below runs.
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const section = ref.current;
    if (!section || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = Date.now();
        setProgress(0);
        timer = window.setInterval(() => {
          const t = Math.min(1, (Date.now() - start) / DURATION_MS);
          setProgress(1 - Math.pow(1 - t, 3));
          if (t >= 1) window.clearInterval(timer);
        }, 30);
      },
      { threshold: 0.1 },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section className="cell stats" ref={ref} aria-label="Numbers">
      {STATS.map(({ value, label }) => (
        <div className="stat" key={label}>
          {isTodo(value) ? (
            <div className="num todo">TODO</div>
          ) : (
            <div className="num">
              <span aria-hidden="true">
                {Math.round(value * progress).toLocaleString("en-GB")}
              </span>
              <span className="sr">{value.toLocaleString("en-GB")}</span>
              <sup>+</sup>
            </div>
          )}
          <p>
            {label}
            {isTodo(value) ? <Placeholder>add number</Placeholder> : null}
          </p>
        </div>
      ))}
    </section>
  );
}
