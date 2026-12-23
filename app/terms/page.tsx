import { LegalPage } from "@/components/legal/LegalPage";
import {
  LEGAL_EFFECTIVE_DATE,
  TERMS_INTRO,
  TERMS_SECTIONS,
} from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "The rules for using this website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      effectiveDate={LEGAL_EFFECTIVE_DATE}
      intro={TERMS_INTRO}
      sections={TERMS_SECTIONS}
    />
  );
}
