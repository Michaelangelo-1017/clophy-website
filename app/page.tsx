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
  return (
    <>
      <Hero />
      <PipelineJourney />
      <LeakMap />
      <ReportPreview />
      <WhoIWorkWith tone="dark" />
      <Testimonials />
      <StoryBlock
        shortLines={STORY_SHORT_HOME}
        fullParagraphs={STORY_FULL_HOME}
      />
      <VisualTimeline limit={6} showAboutLink />
      <FinalCTA />
    </>
  );
}
