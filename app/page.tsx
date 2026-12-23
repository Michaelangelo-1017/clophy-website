import { AboutTeaser } from "@/components/home/AboutTeaser";
import { BringSection } from "@/components/home/BringSection";
import { CaseCards } from "@/components/home/CaseCards";
import { ClosingCard } from "@/components/home/ClosingCard";
import { FocusPanel } from "@/components/home/FocusPanel";
import { GuestMarquee } from "@/components/home/GuestMarquee";
import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <GuestMarquee />
      <AboutTeaser />
      <Stats />
      <Statement />
      <BringSection />
      <FocusPanel />
      <CaseCards />
      <Testimonials />
      <ClosingCard />
    </>
  );
}
