import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import {
  LEGAL_EFFECTIVE_DATE,
  TERMS_INTRO,
  TERMS_SECTIONS,
} from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for Clophy — the rules governing use of our website and related services.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service | Clophy",
    description:
      "Terms governing use of the Clophy website and related services.",
    url: "/terms",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      effectiveDate={LEGAL_EFFECTIVE_DATE}
      intro={TERMS_INTRO}
      sections={TERMS_SECTIONS}
    />
  );
}
