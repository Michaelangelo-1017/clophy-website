import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { FounderProfile } from "@/components/about/FounderProfile";
import { FinalCTA } from "@/components/home/FinalCTA";
import { StoryBlock } from "@/components/visuals/StoryBlock";
import { VisualTimeline } from "@/components/visuals/VisualTimeline";
import {
  STORY_FULL_ABOUT,
  STORY_SHORT_ABOUT,
} from "@/data/visuals";

export const metadata: Metadata = {
  title: "About",
  description:
    "Clophy is built by Michaelangelo Agbodike — a self-taught founder in Luton, England, building done-for-you lead-to-call systems for high-ticket coaches and consultants.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Clophy",
    description:
      "Solo founder. Self-taught. Building in public. The story behind Clophy.",
    url: "/about",
    type: "profile",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <FounderProfile />
      <StoryBlock
        shortLines={STORY_SHORT_ABOUT}
        fullParagraphs={STORY_FULL_ABOUT}
        showProof
      />
      <VisualTimeline />
      <FinalCTA />
    </>
  );
}
