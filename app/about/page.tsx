import Link from "next/link";
import { ClosingCard } from "@/components/home/ClosingCard";
import { Placeholder } from "@/components/shared/Placeholder";
import { Portrait } from "@/components/shared/Portrait";
import { pageMetadata } from "@/lib/metadata";
import { isTodo, podcastLabel, siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "About",
  description: `About ${siteConfig.siteName}, podcast host, community manager and SaaS founder based in ${siteConfig.location}.`,
  path: "/about",
});

/** TODO: replace these prompts with your own story, then remove the tag. */
const STORY = [
  "[Where you started. What you were doing before the podcast and the community, and what kept pulling your attention away.]",
  "[The moment you decided focus was the thing to work on. Keep it to one real story.]",
  "[How the podcast began, and what the conversations have taught you.]",
  "[How you came to manage the community, and what you see people struggle with most.]",
  "[What you are building now, and who it is for.]",
];

export default function AboutPage() {
  const { communityName, communityMembers } = siteConfig;
  return (
    <>
      <header className="cell page-head">
        <h1>
          About <span className="hl">me.</span>
        </h1>
        <p>
          I&apos;m a podcast host, community manager and SaaS founder. I help
          ambitious people stay focused and disciplined.
        </p>
      </header>

      <section className="cell about about-page">
        <Portrait />
        <div className="draft-copy">
          <Placeholder>TODO: write your story</Placeholder>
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
              `${communityMembers.toLocaleString("en-GB")} members so far.`
            )}
          </p>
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
