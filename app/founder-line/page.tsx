import type { Metadata } from "next";
import { ContentHero } from "@/components/content/ContentHero";
import { YouTubeFeed } from "@/components/content/YouTubeFeed";
import { LinkedInSection } from "@/components/content/LinkedInSection";
import { FinalCTA } from "@/components/home/FinalCTA";
import { fetchLatestVideos } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Founder Line",
  description:
    "Founder Line — follow the Clophy journey on YouTube and LinkedIn. Cold calls, installs, lessons, and builds documented as they happen.",
  alternates: { canonical: "/founder-line" },
  openGraph: {
    title: "Founder Line | Clophy",
    description:
      "The journey in public — latest videos from The Founder Line plus founder updates on LinkedIn.",
    url: "/founder-line",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Founder Line | Clophy",
    description:
      "Latest from YouTube and updates on LinkedIn — building Clophy in public.",
  },
};

export default async function FounderLinePage() {
  const videos = await fetchLatestVideos(6);

  return (
    <>
      <ContentHero />
      <YouTubeFeed videos={videos} />
      <LinkedInSection />
      <FinalCTA />
    </>
  );
}
