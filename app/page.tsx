import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Testimonials } from "@/components/home/Testimonials";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { WhoIWorkWith } from "@/components/home/WhoIWorkWith";
import { OriginStory } from "@/components/home/OriginStory";
import { FinalCTA } from "@/components/home/FinalCTA";

const META_DESCRIPTION =
  "Clophy builds done-for-you systems that turn applications into booked, qualified sales calls for coaches and consultants selling high-ticket offers. Start with a free pipeline assessment and report.";

export const metadata: Metadata = {
  title: {
    absolute: "Clophy | Lead-to-Call Systems for High-Ticket Coaches and Consultants",
  },
  description: META_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Clophy | Lead-to-Call Systems for High-Ticket Coaches and Consultants",
    description: META_DESCRIPTION,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clophy | Lead-to-Call Systems for High-Ticket Coaches and Consultants",
    description: META_DESCRIPTION,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Testimonials />
      <WhatWeDo />
      <WhoIWorkWith tone="dark" />
      <OriginStory />
      <FinalCTA />
    </>
  );
}
