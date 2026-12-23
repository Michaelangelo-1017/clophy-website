"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { formatTime, MAX_NAME, type Board } from "@/lib/leaderboard";

export type Player = { name: string; email: string };

type Props = {
  moves: number;
  seconds: number;
  /** Kept by the game, so a second go does not mean typing it all again. */
  player: Player;
  onPlayer: (player: Player) => void;
};

async function load(init?: RequestInit): Promise<Board> {
  const response = await fetch("/api/leaderboard", init);
  if (!response.ok) throw new Error("Leaderboard request failed");
  return response.json();
}

/** Shows nothing when the leaderboard cannot be reached. */
export function Leaderboard({ moves, seconds, player, onPlayer }: Props) {
  const [board, setBoard] = useState<Board | null>(null);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "failed">(
    "idle",
  );

  useEffect(() => {
    let ignore = false;
    load()
      .then((latest) => {
        if (!ignore) setBoard((current) => current ?? latest);
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, []);

  async function save(event: FormEvent) {
    event.preventDefault();
    setStatus("saving");
    try {
      setBoard(
        await load({
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...player, moves, seconds }),
        }),
      );
      setStatus("saved");
    } catch {
      setStatus("failed");
    }
  }

  if (!board) return null;

  return (
    <div className="board">
      {status === "saved" ? (
        <p className="board-place" role="status">
          {board.place
            ? `You're number ${board.place} on the board.`
            : "Your score is saved."}{" "}
          Think you can beat it?
        </p>
      ) : (
        <form onSubmit={save}>
          <p className="board-title">Get your name on the leaderboard</p>
          <div className="board-fields">
            <input
              aria-label="Name, shown on the leaderboard"
              placeholder="Name"
              autoComplete="given-name"
              required
              maxLength={MAX_NAME}
              value={player.name}
              onChange={(e) => onPlayer({ ...player, name: e.target.value })}
            />
            <input
              aria-label="Email"
              placeholder="Email"
              type="email"
              autoComplete="email"
              required
              maxLength={200}
              value={player.email}
              onChange={(e) => onPlayer({ ...player, email: e.target.value })}
            />
            <button className="pill" disabled={status === "saving"}>
              {status === "saving" ? "Saving" : "Join"}
            </button>
          </div>
          <small>
            Joining also signs you up to my newsletter. Unsubscribe any time.
            Only your name and score are shown.{" "}
            <Link href="/privacy">Privacy policy</Link>
          </small>
          {status === "failed" ? (
            <p className="board-error" role="alert">
              That didn&apos;t save. Give it another go.
            </p>
          ) : null}
        </form>
      )}
      {board.top.length > 0 ? (
        <ol aria-label="Top scores">
          {board.top.map((score, i) => (
            <li
              key={i}
              className={
                status === "saved" && board.place === i + 1 ? "me" : undefined
              }
            >
              <b>{i + 1}</b>
              <span>{score.name}</span>
              <em>
                {score.moves} moves, {formatTime(score.seconds)}
              </em>
            </li>
          ))}
        </ol>
      ) : (
        <p className="board-empty">Nobody&apos;s on it yet. Be the first.</p>
      )}
    </div>
  );
}
