import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { WhoIWorkWith } from "@/components/home/WhoIWorkWith";
import { Testimonials } from "@/components/home/Testimonials";
import { FinalCTA } from "@/components/home/FinalCTA";
import { PipelineJourney } from "@/components/visuals/PipelineJourney";
import { LeakMap } from "@/components/visuals/LeakMap";
import { ReportPreview } from "@/components/visuals/ReportPreview";
import { StoryBlock } from "@/components/visuals/StoryBlock";
import { VisualTimeline } from "@/components/visuals/VisualTimeline";
import { ProofStrip } from "@/components/visuals/ProofStrip";
import {
  listExistingProof,
  resolveFounderPortrait,
} from "@/lib/proofAssets";
import {
  STORY_FULL_HOME,
  STORY_SHORT_HOME,
} from "@/data/visuals";

const META_DESCRIPTION =
  "Clophy builds done-for-you systems that turn applications into booked, qualified sales calls for coaches and consultants selling high-ticket offers. Start with a free pipeline assessment and report.";

export const metadata: Metadata = {
  title: {
    absolute:
      "Clophy | Lead-to-Call Systems for High-Ticket Coaches and Consultants",
  },
  description: META_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title:
      "Clophy | Lead-to-Call Systems for High-Ticket Coaches and Consultants",
    description: META_DESCRIPTION,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Clophy | Lead-to-Call Systems for High-Ticket Coaches and Consultants",
    description: META_DESCRIPTION,
  },
};

export default function HomePage() {
  const portrait = resolveFounderPortrait();
  const communityImages = listExistingProof([
    "community-1.jpg",
    "community-2.jpg",
    "community-3.jpg",
    "community-4.jpg",
    "community-5.jpg",
    "community-6.jpg",
  ]).map((file) => `/images/proof/${file}`);

  const proofStrip = {
    communityLogo: listExistingProof(["community-logo.png"])[0]
      ? "/images/proof/community-logo.png"
      : null,
    podcastCover: listExistingProof(["podcast-cover.jpg"])[0]
      ? "/images/proof/podcast-cover.jpg"
      : null,
    googleReviewsHref:
      "https://www.google.com/search?q=Clophy+Reviews",
  };

  const showProofStrip =
    Boolean(proofStrip.communityLogo) || Boolean(proofStrip.podcastCover);

  return (
    <>
      <Hero portraitSrc={portrait} />
      {showProofStrip ? <ProofStrip data={proofStrip} /> : null}
      <PipelineJourney />
      <LeakMap />
      <ReportPreview />
      <WhoIWorkWith />
      <Testimonials />
      <StoryBlock
        shortLines={STORY_SHORT_HOME}
        fullParagraphs={STORY_FULL_HOME}
        portraitSrc={portrait}
        communityImages={communityImages}
      />
      <VisualTimeline initialCount={6} showAboutLink />
      <FinalCTA portraitSrc={portrait} />
    </>
  );
}
