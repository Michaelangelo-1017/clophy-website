import Link from "next/link";
import { ClosingCard } from "@/components/home/ClosingCard";
import { Placeholder } from "@/components/shared/Placeholder";
import { Portrait } from "@/components/shared/Portrait";
import { Swash } from "@/components/shared/Swash";
import { headline } from "@/lib/fonts";
import { pageMetadata } from "@/lib/metadata";
import { isTodo, podcastLabel, siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "About",
  description: `About ${siteConfig.siteName}, podcast host, SaaS founder and community manager based in ${siteConfig.location}.`,
  path: "/about",
});

const STORY = [
  "When I started my first business, I was excited to do great work for people (still am btw 😉). However, on the road, I got lost, distracted and focused my efforts doing things that made me \"busy\" instead of \"productive\".",
  "When I finally realised it, I wanted to kick myself for not being disciplined enough. But after a lot of thinking, I realised that yes, I'm mostly to blame, however our environment has been designed to work against us. Designed to keep on scrolling, to keep on multitasking, to keep on doing the things that don't move us towards our dream!",
  "I decided enough was enough and to take matters into my own hands and help others who are experiencing the same thing!",
  "So I started Built On Signal, where I get entrepreneurs to share how they are battling that noise and focusing on their SIGNAL, the thing that truly matters to move them forward.",
  "Soon enough I became the Community Manager of School of Mentors, where I've spoken with thousands of entrepreneurs, and I've helped some of them in my own time. One went from not knowing how to build a landing page to hosting their first webinar with some guidance from me.",
  "Most of the people I meet aren't short on ambition. They're buried, the same way I was. Too many things pulling at them, and nobody holding them to the one that matters.",
  "And now I'm building SurfHold, a focus app for learners and builders in tech (myself being one of them) to focus on one thing that matters in that moment and pull them back to it anytime they drift into the noise.",
];

export default function AboutPage() {
  const { communityName, communityMembers, communityLink } = siteConfig;
  return (
    <>
      <header className="cell page-head about-head">
        <h1 className={headline.className}>
          About <Swash>me.</Swash>
        </h1>
        <p>
          I&apos;m a podcast host, SaaS founder and community manager. I help
          ambitious people stay focused and disciplined.
        </p>
      </header>

      <section className="cell about about-page">
        <Portrait />
        <div className="prose">
          {STORY.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <div className="two">
        <div id="community">
          <span className="tag">The community</span>
          <h2>
            {isTodo(communityName) ? (
              <Placeholder>TODO: community name</Placeholder>
            ) : (
              communityName
            )}
          </h2>
          <p>
            I manage a community of entrepreneurs who hold each other to a
            higher standard.{" "}
            {isTodo(communityMembers) ? (
              <Placeholder>TODO: member count</Placeholder>
            ) : (
              `${communityMembers.toLocaleString("en-GB")}+ members so far.`
            )}
          </p>
          {isTodo(communityLink) ? null : (
            <>
              <a
                className="pill"
                href={communityLink}
                target="_blank"
                rel="noopener sponsored"
              >
                Join the community
                <span className="sr">(opens in a new tab)</span>
              </a>
              <small className="aff">Affiliate link</small>
            </>
          )}
        </div>
        <div>
          <span className="tag">The podcast</span>
          <h2>{podcastLabel}</h2>
          <p>
            Honest conversations with founders, coaches and builders on staying
            focused.
          </p>
          <Link className="pill" href="/podcast">
            Listen to the Podcast
          </Link>
        </div>
      </div>

      <ClosingCard />
    </>
  );
}
