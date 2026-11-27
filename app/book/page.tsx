import type { Metadata } from "next";
import { BookPageContent } from "@/components/book/BookPageContent";

export const metadata: Metadata = {
  title: "Free Pipeline Assessment",
  description:
    "Apply for a free Pipeline Assessment with Clophy. Complete the short form, then book a time that works for you.",
  alternates: { canonical: "/book" },
  openGraph: {
    title: "Apply for Your Free Pipeline Assessment | Clophy",
    description:
      "Complete the short form to qualify, then pick a date and time for your Free Pipeline Assessment.",
    url: "/book",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apply for Your Free Pipeline Assessment | Clophy",
    description:
      "Complete the short form to qualify, then pick a date and time for your Free Pipeline Assessment.",
  },
};

export default function BookPage() {
  return <BookPageContent />;
}
