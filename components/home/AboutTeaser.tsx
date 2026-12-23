import { DraftTag, Placeholder } from "@/components/shared/Placeholder";
import { Portrait } from "@/components/shared/Portrait";
import { isTodo, siteConfig } from "@/lib/site-config";

export function AboutTeaser() {
  const { communityName } = siteConfig;
  return (
    <section className="cell about">
      <Portrait />
      <div>
        <h2>
          Focus is a skill. I&apos;m building a life, a community and a company
          around it.
        </h2>
        <p>
          I host a podcast for people who want to get more done with fewer
          distractions. I manage the{" "}
          {isTodo(communityName) ? (
            <Placeholder>TODO: community name</Placeholder>
          ) : (
            communityName
          )}{" "}
          community, and I&apos;m building a SaaS product that helps people stay
          on track. <DraftTag>draft bio</DraftTag>
        </p>
      </div>
    </section>
  );
}
