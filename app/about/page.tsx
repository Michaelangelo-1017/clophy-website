import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { FounderProfile } from "@/components/about/FounderProfile";
import { FinalCTA } from "@/components/home/FinalCTA";
import { StoryBlock } from "@/components/visuals/StoryBlock";
import { VisualTimeline } from "@/components/visuals/VisualTimeline";
import { ProofImage } from "@/components/visuals/ProofImage";
import { Container } from "@/components/shared/Container";
import {
  listExistingProof,
  resolveFounderPortrait,
} from "@/lib/proofAssets";
import {
  STORY_FULL_ABOUT,
  STORY_SHORT_ABOUT,
} from "@/data/visuals";

export const metadata: Metadata = {
  title: "About",
  description:
    "I'm Michaelangelo Agbodike — a self-taught founder in Luton, England, building done-for-you lead-to-call systems for high-ticket coaches and consultants.",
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
  const portrait = resolveFounderPortrait();
  const communityImages = listExistingProof([
    "community-1.jpg",
    "community-2.jpg",
    "community-3.jpg",
    "community-4.jpg",
    "community-5.jpg",
    "community-6.jpg",
  ]).map((file) => `/images/proof/${file}`);

  const podcastCover = listExistingProof(["podcast-cover.jpg"])[0];
  const guests = listExistingProof([
    "guest-1.jpg",
    "guest-2.jpg",
    "guest-3.jpg",
    "guest-4.jpg",
  ]);
  const showPodcast = Boolean(podcastCover) || guests.length > 0;

  return (
    <>
      <AboutHero />
      <FounderProfile portraitSrc={portrait} />
      <StoryBlock
        shortLines={STORY_SHORT_ABOUT}
        fullParagraphs={STORY_FULL_ABOUT}
        portraitSrc={portrait}
        communityImages={communityImages}
        sectionNumber="01"
      />

      {showPodcast ? (
        <section className="bg-cream pb-20">
          <Container size="wide" className="max-w-[1200px]">
            <h2 className="font-tight text-3xl font-semibold text-navy">
              The{" "}
              <span className="text-amber underline decoration-amber decoration-2 underline-offset-[0.18em]">
                podcast.
              </span>
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {podcastCover ? (
                <ProofImage
                  src={`/images/proof/${podcastCover}`}
                  alt="Built On Signal podcast cover"
                />
              ) : null}
              {guests.map((file) => (
                <ProofImage
                  key={file}
                  src={`/images/proof/${file}`}
                  alt="Podcast guest"
                />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <VisualTimeline initialCount={6} />
      <FinalCTA portraitSrc={portrait} />
    </>
  );
}
