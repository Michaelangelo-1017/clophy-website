"use client";

import { useEffect, useRef, useState } from "react";
import { DraftTag } from "@/components/shared/Placeholder";

const SYMBOLS: [symbol: string, name: string][] = [
  ["◆", "diamond"],
  ["●", "circle"],
  ["▲", "triangle"],
  ["■", "square"],
  ["★", "star"],
  ["✚", "cross"],
  ["☾", "moon"],
  ["☀", "sun"],
  ["♥", "heart"],
  ["♠", "spade"],
  ["♣", "club"],
  ["✦", "sparkle"],
];
const PAIRS = SYMBOLS.length;
const TEXT_STYLE = "\uFE0E"; // Stops phones swapping symbols for emoji.

/** Each number is an index into SYMBOLS and appears twice. */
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
            Mini game: test your focus. Tap two squares to find a matching pair.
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
            card !== undefined && (isMatched || isOpen) ? SYMBOLS[card] : null;
          const state = isMatched ? " ok" : isOpen ? " up" : "";
          return (
            <button
              key={i}
              type="button"
              className={`sq${state}`}
              onClick={() => flip(i)}
              aria-label={`Square ${i + 1}, ${face ? face[1] : "face down"}${isMatched ? ", matched" : ""}`}
            >
              {face ? face[0] + TEXT_STYLE : null}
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
