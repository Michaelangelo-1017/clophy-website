import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudyBySlug } from "@/data/caseStudies";
import { CaseStudyDetail } from "@/components/case-studies/CaseStudyDetail";
import { FinalCTA } from "@/components/home/FinalCTA";

const SLUG = "chaz-horn-1";

export const metadata: Metadata = {
  title: "Chaz Horn — Documents Sorting System",
  description:
    "How Chaz Horn automated document sorting with an AI-powered system that files documents into the right folders in minutes.",
  alternates: { canonical: `/case-studies/${SLUG}` },
  openGraph: {
    title: "Chaz Horn | Documents Sorting System",
    description:
      "Documents Sorting System — auto-file documents by content, including newly added files.",
    url: `/case-studies/${SLUG}`,
    type: "article",
  },
};

export default function ChazHornDocumentsCaseStudyPage() {
  const study = getCaseStudyBySlug(SLUG);
  if (!study) notFound();

  return (
    <>
      <CaseStudyDetail study={study} />
      <FinalCTA />
    </>
  );
}
