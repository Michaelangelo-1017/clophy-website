import type { Metadata } from "next";
import { BookPageContent } from "@/components/book/BookPageContent";

export const metadata: Metadata = {
  title: "Book",
  description:
    "Qualify for a free discovery call with Clophy. Complete the short form, then book a time that works for you.",
  alternates: { canonical: "/book" },
  openGraph: {
    title: "Qualify for a Discovery Call | Clophy",
    description:
      "Complete the short form to qualify, then pick a date and time for your discovery call.",
    url: "/book",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qualify for a Discovery Call | Clophy",
    description:
      "Complete the short form to qualify, then pick a date and time for your discovery call.",
  },
};

export default function BookPage() {
  return <BookPageContent />;
}
