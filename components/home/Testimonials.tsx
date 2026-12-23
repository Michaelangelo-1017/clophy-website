"use client";

import { useRef, useState, type TouchEvent } from "react";
import { GoogleIcon } from "@/components/shared/BrandIcons";
import { GOOGLE_REVIEWS_LINK, TESTIMONIALS } from "@/data/testimonials";

const COUNT = TESTIMONIALS.length;
const SWIPE_PX = 40;
/** Quotes shorter than this get bigger type, so the card is not half empty. */
const SHORT_QUOTE = 160;

/** One clear card in the middle, with the ones either side out of focus. */
export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const touchX = useRef(0);

  const move = (by: number) =>
    setCurrent((value) => (value + by + COUNT) % COUNT);

  const place = (index: number) => {
    const steps = (index - current + COUNT) % COUNT;
    if (steps === 0) return "now";
    if (steps === 1) return "next";
    return steps === COUNT - 1 ? "prev" : "away";
  };

  const onTouchEnd = (event: TouchEvent) => {
    const distance = event.changedTouches[0].clientX - touchX.current;
    if (Math.abs(distance) > SWIPE_PX) move(distance < 0 ? 1 : -1);
  };

  return (
    <section className="cell" id="testimonials">
      <h2 className="big">
        What people <span className="hl">say.</span>
      </h2>
      <p className="cases-intro">One thing at a time.</p>
      <div className="carousel">
        <div
          className="quotes"
          onTouchStart={(event) => {
            touchX.current = event.touches[0].clientX;
          }}
          onTouchEnd={onTouchEnd}
        >
          {TESTIMONIALS.map((item, i) => {
            const position = place(i);
            const active = position === "now";
            const short = item.body.length < SHORT_QUOTE;
            return (
              <figure
                className={`quote ${position}${short ? " short" : ""}`}
                key={item.id}
                aria-hidden={!active}
                onClick={
                  position === "next"
                    ? () => move(1)
                    : position === "prev"
                      ? () => move(-1)
                      : undefined
                }
              >
                {item.source === "google" ? (
                  <div
                    className="stars"
                    role="img"
                    aria-label="5 out of 5 stars"
                  >
                    ★★★★★
                  </div>
                ) : null}
                <blockquote>
                  {item.body.split("\n\n").map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </blockquote>
                <figcaption>
                  <strong>{item.name}</strong>
                  {item.company ? <span>{item.company}</span> : null}
                  {item.source === "google" ? (
                    <a
                      className="quote-source"
                      href={GOOGLE_REVIEWS_LINK}
                      target="_blank"
                      rel="noopener"
                      tabIndex={active ? undefined : -1}
                    >
                      <GoogleIcon width={16} height={16} />
                      Google review
                      <span className="sr">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="quote-source">Comment on Skool</span>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>
        <button
          type="button"
          className="round back"
          aria-label="Previous testimonial"
          onClick={() => move(-1)}
        >
          ←
        </button>
        <button
          type="button"
          className="round forward"
          aria-label="Next testimonial"
          onClick={() => move(1)}
        >
          →
        </button>
      </div>
      <p className="sr" aria-live="polite">
        Testimonial {current + 1} of {COUNT}, {TESTIMONIALS[current].name}
      </p>
    </section>
  );
}
