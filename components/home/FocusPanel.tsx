"use client";

import { useEffect, useState } from "react";
import { DraftTag } from "@/components/shared/Placeholder";
import { TickRing } from "@/components/shared/TickRing";

const CYCLE_MS = 3600;

const STEPS = [
  {
    title: "Distraction",
    text: "Attention gets pulled in ten directions before you've started the work that matters.",
    art: (
      <>
        <circle cx="55" cy="55" r="5" />
        <path d="M55 48V14M55 62v34M48 55H14M62 55h34M50 50 26 26M60 50l24-24M50 60 26 84M60 60l24 24" />
      </>
    ),
  },
  {
    title: "Clarity",
    text: "Decide the one thing that moves the week forward. Everything else waits.",
    art: (
      <>
        <circle cx="55" cy="55" r="30" />
        <circle cx="55" cy="55" r="4" />
        <path d="M55 10v20M55 80v20M10 55h20M80 55h20" />
      </>
    ),
  },
  {
    title: "Routine",
    text: "Small daily habits beat bursts of motivation. Build the rhythm first.",
    art: (
      <>
        <path d="M20 55a35 35 0 0 1 60-24M90 55a35 35 0 0 1-60 24" />
        <path d="M80 18v14H66M30 92V78h14" />
      </>
    ),
  },
  {
    title: "Accountability",
    text: "Show up where people expect you to. Community makes discipline easier.",
    art: (
      <>
        <circle cx="42" cy="55" r="26" />
        <circle cx="68" cy="55" r="26" />
      </>
    ),
  },
  {
    title: "Momentum",
    text: "Focus compounds. Each finished day makes the next one easier.",
    art: (
      <>
        <path d="M12 92h22V70h22V48h22V26h20" />
        <path d="M82 14l16 12-16 12" />
      </>
    ),
  },
];

/**
 * Winds from side to side, one bend per step. Each step is 100 units tall and
 * its stop sits halfway down, on the left (0) or the right (100).
 */
const ROAD =
  "M50 0C50 25 0 20 0 50C0 100 100 100 100 150C100 200 0 200 0 250C0 300 100 300 100 350C100 400 0 400 0 450C0 480 50 475 50 500";

export function FocusPanel() {
  const [current, setCurrent] = useState(0);

  // Restarts whenever the step changes, so a click always gets a full turn.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(
      () => setCurrent((current + 1) % STEPS.length),
      CYCLE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [current]);

  const move = (by: number) =>
    setCurrent((current + by + STEPS.length) % STEPS.length);

  return (
    <div className="panelwrap">
      <section className="dark">
        <span className="tag">
          How I think about focus <DraftTag />
        </span>
        <h2>
          Staying on course,
          <br />
          in five steps.
        </h2>
        <p className="sub">
          Most people don&apos;t lack ambition. They lack a simple system for
          staying on course.
        </p>
        <div className="dialrow">
          <button
            type="button"
            className="round"
            aria-label="Previous step"
            onClick={() => move(-1)}
          >
            ←
          </button>
          <div className="dialbox" aria-hidden="true">
            <TickRing
              className="dial-ring"
              count={90}
              radius={110}
              minor={6}
              major={12}
              minorColor="#3A3A40"
              majorColor="#E3B35A"
            />
            <div className="ill">
              {STEPS.map(({ title, art }, i) => (
                <svg
                  key={title}
                  viewBox="0 0 110 110"
                  className={i === current ? "on" : undefined}
                >
                  {art}
                </svg>
              ))}
            </div>
            <div className="cap">
              <b>{String(current + 1).padStart(2, "0")} /</b>
              <span>{STEPS[current].title}</span>
            </div>
          </div>
          <button
            type="button"
            className="round"
            aria-label="Next step"
            onClick={() => move(1)}
          >
            →
          </button>
        </div>
        <div className="roadmap">
          <svg
            className="road"
            viewBox="0 0 100 500"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path className="tarmac" d={ROAD} />
            <path className="dashes" d={ROAD} />
          </svg>
          <svg
            className="road lit"
            viewBox="0 0 100 500"
            preserveAspectRatio="none"
            aria-hidden="true"
            // The road only ever runs down, so uncovering it lights it up.
            style={{
              clipPath: `inset(-20px -20px ${100 - ((current + 0.5) / STEPS.length) * 100}% -20px)`,
            }}
          >
            <path d={ROAD} />
          </svg>
          {STEPS.map(({ title, text }, i) => (
            <button
              key={title}
              type="button"
              className={`stop${i <= current ? " passed" : ""}${i === current ? " on" : ""}`}
              aria-pressed={i === current}
              onClick={() => setCurrent(i)}
            >
              <i aria-hidden="true">{i + 1}</i>
              <span>
                <b>{title}</b>
                {text}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
