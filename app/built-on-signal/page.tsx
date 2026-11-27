import type { Metadata } from "next";
import { ContentHero } from "@/components/content/ContentHero";
import { YouTubeFeed } from "@/components/content/YouTubeFeed";
import { LinkedInSection } from "@/components/content/LinkedInSection";
import { FinalCTA } from "@/components/home/FinalCTA";
import { fetchLatestVideos } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Built On Signal",
  description:
    "Built On Signal — follow the Clophy journey on YouTube and LinkedIn. Cold calls, installs, lessons, and builds documented as they happen.",
  alternates: { canonical: "/built-on-signal" },
  openGraph: {
    title: "Built On Signal | Clophy",
    description:
      "The journey in public — latest videos from Built On Signal plus founder updates on LinkedIn.",
    url: "/built-on-signal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Built On Signal | Clophy",
    description:
      "Latest from YouTube and updates on LinkedIn — building Clophy in public.",
  },
};

export default async function BuiltOnSignalPage() {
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
