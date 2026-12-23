"use client";

import { useEffect, useRef, useState } from "react";
import { DraftTag } from "@/components/shared/Placeholder";
import { APP_LOGOS } from "@/lib/app-logos";

const PAIRS = APP_LOGOS.length;

/** Each number is an index into APP_LOGOS and appears twice. */
function shuffledDeck(): number[] {
  const deck = Array.from({ length: PAIRS * 2 }, (_, i) => i % PAIRS);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function MemoryGame() {
  // Shuffled after mount so the server and browser markup match.
  const [deck, setDeck] = useState<number[] | null>(null);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const timer = useRef<number>();

  useEffect(() => {
    setDeck(shuffledDeck());
    return () => window.clearTimeout(timer.current);
  }, []);

  function flip(index: number) {
    if (!deck || open.length === 2) return;
    if (open.includes(index) || matched.includes(deck[index])) return;
    if (open.length === 0) {
      setOpen([index]);
      return;
    }
    const [first] = open;
    setMoves((value) => value + 1);
    if (deck[first] === deck[index]) {
      setMatched((value) => [...value, deck[index]]);
      setOpen([]);
      return;
    }
    setOpen([first, index]);
    timer.current = window.setTimeout(() => setOpen([]), 650);
  }

  function restart() {
    setDeck(shuffledDeck());
    setOpen([]);
    setMatched([]);
    setMoves(0);
  }

  const won = matched.length === PAIRS;

  return (
    <>
      <div className="bring-top">
        <h2 className="big">
          What I bring <span className="hl">to the table.</span>
        </h2>
        <div>
          <p>
            Conversations, community and tools that help people stay focused and
            disciplined. <DraftTag />
          </p>
          <div className="game-note">
            Mini game: test your focus. Tap two squares to find a matching app.
          </div>
          <div className="game-info" aria-live="polite">
            Moves: {moves} · Pairs found: {matched.length} / {PAIRS}
          </div>
        </div>
      </div>
      <div className="game-grid">
        {Array.from({ length: PAIRS * 2 }, (_, i) => {
          const card = deck?.[i];
          const isMatched = card !== undefined && matched.includes(card);
          const isOpen = open.includes(i);
          const face =
            card !== undefined && (isMatched || isOpen) ? APP_LOGOS[card] : null;
          const state = isMatched ? " ok" : isOpen ? " up" : "";
          return (
            <button
              key={i}
              type="button"
              className={`sq${state}`}
              onClick={() => flip(i)}
              aria-label={`Square ${i + 1}, ${face ? face.name : "face down"}${isMatched ? ", matched" : ""}`}
            >
              {face ? (
                <svg viewBox="0 0 24 24" fill={face.color} aria-hidden="true">
                  <path d={face.path} />
                </svg>
              ) : null}
            </button>
          );
        })}
      </div>
      {won ? (
        <div className="win" role="status">
          Nice. That&apos;s focus. Now go listen to the podcast.
          <button type="button" className="again" onClick={restart}>
            Play again
          </button>
        </div>
      ) : null}
    </>
  );
}
