import { NextResponse } from "next/server";
import { ENQUIRY_TYPES } from "@/lib/site-config";

export const dynamic = "force-dynamic";

const MAX_FIELD = 500;
const MAX_MESSAGE = 5000;

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  enquiryType?: unknown;
  message?: unknown;
};

function asTrimmedString(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max) return null;
  return trimmed;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= MAX_FIELD;
}

export async function POST(request: Request) {
  const webhookUrl = process.env.N8N_CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return NextResponse.json(
      { error: "Contact form is not configured." },
      { status: 503 },
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = asTrimmedString(body.name, MAX_FIELD);
  const email = asTrimmedString(body.email, MAX_FIELD);
  const enquiryType = ENQUIRY_TYPES.find((type) => type === body.enquiryType);
  const message = asTrimmedString(body.message, MAX_MESSAGE);

  if (!name || !email || !enquiryType || !message || !isValidEmail(email)) {
    return NextResponse.json({ error: "Invalid form fields." }, { status: 400 });
  }

  const payload = {
    name,
    email,
    enquiryType,
    message,
    // The n8n workflow was built around these two keys, so keep sending them.
    business: enquiryType,
    phone: "",
    submittedAt: new Date().toISOString(),
  };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to deliver message." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to deliver message." },
      { status: 502 },
    );
  }
}
