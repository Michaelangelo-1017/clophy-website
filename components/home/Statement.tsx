"use client";

import { Fragment, useEffect, useRef, useState } from "react";

const WORDS =
  "Most people don't need more motivation. They need fewer distractions, a clear next step and people who hold them to it. That's what I talk about, build and manage every day.".split(
    " ",
  );

export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLit(WORDS.length);
      return;
    }
    const update = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35)),
      );
      setLit(Math.floor(progress * WORDS.length * 1.15));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section className="cell">
      <span className="tag">My belief</span>
      <p className="statement" ref={ref}>
        {WORDS.map((word, i) => (
          <Fragment key={i}>
            <span className={i < lit ? "on" : undefined}>{word}</span>{" "}
          </Fragment>
        ))}
      </p>
    </section>
  );
}
