import { NextResponse } from "next/server";
import { MAX_NAME, type Board, type Score } from "@/lib/leaderboard";

export const dynamic = "force-dynamic";

const TIMEOUT_MS = 9000;

function toScore(value: unknown): Score | null {
  const row = value as Partial<Score> | null;
  if (typeof row?.name !== "string") return null;
  if (!Number.isFinite(row.moves) || !Number.isFinite(row.seconds)) return null;
  // Only these three fields ever reach the browser, never an email address.
  return {
    name: row.name.slice(0, MAX_NAME),
    moves: Number(row.moves),
    seconds: Number(row.seconds),
  };
}

/** The n8n workflow saves the score, if there is one, and returns the board. */
async function askWorkflow(payload: object, saving: boolean) {
  const url = process.env.N8N_LEADERBOARD_WEBHOOK_URL?.trim();
  if (!url) {
    return NextResponse.json(
      { error: "Leaderboard is not configured." },
      { status: 503 },
    );
  }
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error("Workflow failed");
    const data = await response.json();
    // No place means the row is not in the sheet, for example because someone
    // else saved at the same instant. Say so, rather than claim it was saved.
    if (!Array.isArray(data.top) || (saving && !(data.saved && data.place))) {
      throw new Error("Unexpected workflow answer");
    }
    const board: Board = {
      top: data.top.map(toScore).filter(Boolean),
      place: Number.isInteger(data.place) ? data.place : null,
    };
    return NextResponse.json(board);
  } catch {
    return NextResponse.json(
      { error: "Leaderboard is not available." },
      { status: 502 },
    );
  }
}

export async function GET() {
  return askWorkflow({ action: "list" }, false);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const { moves, seconds } = body ?? {};
  const valid =
    name &&
    name.length <= MAX_NAME &&
    email.length <= 200 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    Number.isInteger(moves) &&
    Number.isInteger(seconds);
  if (!valid) {
    return NextResponse.json({ error: "Invalid score." }, { status: 400 });
  }
  // The form says that joining the board also joins the newsletter.
  return askWorkflow(
    { action: "save", name, email, moves, seconds, newsletter: true },
    true,
  );
}
