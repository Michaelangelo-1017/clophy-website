import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudyBySlug } from "@/data/caseStudies";
import { CaseStudyDetail } from "@/components/case-studies/CaseStudyDetail";
import { FinalCTA } from "@/components/home/FinalCTA";

const SLUG = "chaz-horn-2";

export const metadata: Metadata = {
  title: "Chaz Horn — Schedule + Document Signing",
  description:
    "How Chaz Horn automated meeting scheduling and document signing so clients receive agreements without the manual follow-up.",
  alternates: { canonical: `/case-studies/${SLUG}` },
  openGraph: {
    title: "Chaz Horn | Schedule + Document Signing",
    description:
      "Schedule + Document Signing System — book meetings and auto-send documents for signature.",
    url: `/case-studies/${SLUG}`,
    type: "article",
  },
};

export default function ChazHornSchedulingCaseStudyPage() {
  const study = getCaseStudyBySlug(SLUG);
  if (!study) notFound();

  return (
    <>
      <CaseStudyDetail study={study} />
      <FinalCTA />
    </>
  );
}
