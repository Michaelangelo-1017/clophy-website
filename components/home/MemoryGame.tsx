"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Leaderboard, type Player } from "@/components/home/Leaderboard";
import { Swash } from "@/components/shared/Swash";
import { APP_LOGOS } from "@/lib/app-logos";
import { disintegrate, type Tile } from "@/lib/disintegrate";
import { headline } from "@/lib/fonts";
import { formatTime } from "@/lib/leaderboard";

const PAIRS = APP_LOGOS.length;
/** How long the finished board stays up before it breaks apart. */
const HOLD = 600;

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
  // From the first tap to the last pair.
  const [seconds, setSeconds] = useState(0);
  const [player, setPlayer] = useState<Player>({ name: "", email: "" });
  const startedAt = useRef(0);
  // True once the finished tiles have broken apart and the message shows.
  const [cleared, setCleared] = useState(false);
  const timer = useRef<number>();
  const grid = useRef<HTMLDivElement>(null);
  const dust = useRef<HTMLCanvasElement>(null);
  const message = useRef<HTMLDivElement>(null);
  const won = matched.length === PAIRS;

  useEffect(() => {
    setDeck(shuffledDeck());
    return () => window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (!won) return;
    const hold = window.setTimeout(() => setCleared(true), HOLD);
    return () => window.clearTimeout(hold);
  }, [won]);

  // Before paint, so there is no blank frame between the tiles and the dots.
  useLayoutEffect(() => {
    if (!cleared || !deck || !grid.current || !dust.current) return;
    message.current?.focus({ preventScroll: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = dust.current.getBoundingClientRect();
    const tiles: Tile[] = Array.from(grid.current.children, (tile, i) => {
      const box = tile.getBoundingClientRect();
      return {
        x: box.left - canvas.left,
        y: box.top - canvas.top,
        size: box.width,
        logo: APP_LOGOS[deck[i]],
      };
    });
    return disintegrate(dust.current, tiles);
  }, [cleared, deck]);

  function flip(index: number) {
    if (!deck || open.length === 2) return;
    if (open.includes(index) || matched.includes(deck[index])) return;
    if (moves === 0 && open.length === 0) startedAt.current = Date.now();
    if (open.length === 0) {
      setOpen([index]);
      return;
    }
    const [first] = open;
    setMoves((value) => value + 1);
    if (deck[first] === deck[index]) {
      setMatched((value) => [...value, deck[index]]);
      if (matched.length === PAIRS - 1) {
        setSeconds(Math.round((Date.now() - startedAt.current) / 1000));
      }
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
    setCleared(false);
    // The button just pressed is gone, so move focus to the new board.
    requestAnimationFrame(() => {
      grid.current?.querySelector("button")?.focus({ preventScroll: true });
    });
  }

  return (
    <>
      <div className="bring-top">
        <h2 className={headline.className}>
          Why this is <Swash>important.</Swash>
        </h2>
        <div>
          <p>
            My dream is to get you to your dream, and to get to your dream you
            have to stay focused on the signal.
          </p>
          <div className="game-note">
            Here&apos;s a mini game to test your focus. Tap two squares to find
            the matching app.
          </div>
          <div className="game-info" aria-live="polite">
            Moves: {moves} · Pairs found: {matched.length} / {PAIRS}
          </div>
        </div>
      </div>
      <div className="game">
        <div className={`game-grid${cleared ? " cleared" : ""}`} ref={grid}>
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
        {cleared ? (
          <>
            <canvas className="dust" ref={dust} aria-hidden="true" />
            <div className="win" ref={message} tabIndex={-1}>
              <h3 className={headline.className}>
                Now - <span className="focus-word">FOCUS!</span>
              </h3>
              <p>
                You cleared the noise in {moves} moves and{" "}
                {formatTime(seconds)}.
              </p>
              <Leaderboard
                moves={moves}
                seconds={seconds}
                player={player}
                onPlayer={setPlayer}
              />
              <div className="btns">
                <Link className="pill" href="/podcast">
                  Listen to the podcast
                </Link>
                <button type="button" className="pill ghost" onClick={restart}>
                  Play again
                </button>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </>
  );
}
