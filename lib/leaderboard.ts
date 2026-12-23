/** Shared by the leaderboard form and app/api/leaderboard/route.ts. */

export type Score = { name: string; moves: number; seconds: number };

/** `place` is the player's position, when they have just saved a score. */
export type Board = { top: Score[]; place: number | null };

/** Names are public, so they are kept short. */
export const MAX_NAME = 24;

export function formatTime(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
