"use client";

import { useState, type FormEvent } from "react";
import { ENQUIRY_TYPES, siteConfig } from "@/lib/site-config";

type Status = "idle" | "sending" | "sent" | "failed";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [mailto, setMailto] = useState(`mailto:${siteConfig.contactEmail}`);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (key: string) => String(data.get(key) ?? "").trim();
    const payload = {
      name: field("name"),
      email: field("email"),
      enquiryType: field("enquiryType"),
      message: field("message"),
    };

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Contact request failed");
      setStatus("sent");
    } catch {
      const subject = `${payload.enquiryType}: ${payload.name}`;
      const body = `${payload.message}\n\n${payload.name}\n${payload.email}`;
      setMailto(
        `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      );
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div className="notice" role="status">
        Got it. Thanks for getting in touch, I&apos;ll read it myself.
      </div>
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          maxLength={500}
        />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={500}
        />
      </div>
      <div>
        <label htmlFor="enquiryType">What&apos;s it about?</label>
        <select id="enquiryType" name="enquiryType" required defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {ENQUIRY_TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required maxLength={5000} />
      </div>
      {status === "failed" ? (
        <div className="notice" role="alert">
          That didn&apos;t send. <a href={mailto}>Send it by email instead</a>,
          your message is already filled in. Or write to{" "}
          {siteConfig.contactEmail}.
        </div>
      ) : null}
      <button className="pill" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : "Send message"}
      </button>
    </form>
  );
}
