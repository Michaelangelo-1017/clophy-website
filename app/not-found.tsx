import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="cell page-head">
      <h1>
        Lost <span className="hl">focus?</span>
      </h1>
      <p>This page doesn&apos;t exist, or it moved.</p>
      <div className="btns">
        <Link className="pill" href="/">
          Back to the start
        </Link>
      </div>
    </section>
  );
}
