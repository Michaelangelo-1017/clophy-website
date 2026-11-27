import type { Metadata } from "next";
import { ServicesHero } from "@/components/services/ServicesHero";
import { WhoIWorkWith } from "@/components/home/WhoIWorkWith";
import { PipelineAssessment } from "@/components/services/PipelineAssessment";
import { LeadToCallSystem } from "@/components/services/LeadToCallSystem";
import { FinalCTA } from "@/components/home/FinalCTA";
import { resolveFounderPortrait } from "@/lib/proofAssets";

const META_DESCRIPTION =
  "Apply for a free Pipeline Assessment and get a written report on where your leads leak. Then, if you want it built, Clophy installs a done-for-you lead-to-call system.";

export const metadata: Metadata = {
  title: "Services",
  description: META_DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | Clophy",
    description: META_DESCRIPTION,
    url: "/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | Clophy",
    description: META_DESCRIPTION,
  },
};

export default function ServicesPage() {
  const portrait = resolveFounderPortrait();

  return (
    <>
      <ServicesHero portraitSrc={portrait} />
      <WhoIWorkWith />
      <PipelineAssessment />
      <LeadToCallSystem />
      <FinalCTA portraitSrc={portrait} />
    </>
  );
}
