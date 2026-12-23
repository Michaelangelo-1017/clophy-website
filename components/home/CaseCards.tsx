import type { ReactNode } from "react";
import { DraftTag, Placeholder } from "@/components/shared/Placeholder";
import { isTodo, siteConfig } from "@/lib/site-config";

type CaseCard = {
  key: string;
  cardTitle: ReactNode;
  cardText: string;
  title: ReactNode;
  summary: string;
  result: ReactNode;
};

export function CaseCards() {
  const {
    communityName,
    communityMembers,
    podcastEpisodes,
    podcastGuests,
    productName,
  } = siteConfig;

  const cards: CaseCard[] = [
    {
      key: "podcast",
      cardTitle: "The Podcast",
      cardText: "Conversations on focus, discipline and building.",
      title: "The Podcast",
      summary: "Founders, coaches and builders share how they stay focused.",
      result: isTodo(podcastEpisodes) || isTodo(podcastGuests) ? (
        <span>
          Episodes and guests <Placeholder>TODO: number</Placeholder>
        </span>
      ) : (
        `${podcastEpisodes}+ episodes, ${podcastGuests}+ guests`
      ),
    },
    {
      key: "community",
      cardTitle: isTodo(communityName) ? "The Community" : communityName,
      cardText: "A community of entrepreneurs holding each other accountable.",
      title: isTodo(communityName) ? (
        <>
          The community <Placeholder>TODO: name</Placeholder>
        </>
      ) : (
        communityName
      ),
      summary: "I manage a community of entrepreneurs.",
      result: isTodo(communityMembers) ? (
        <span>
          Members <Placeholder>TODO: number</Placeholder>
        </span>
      ) : (
        `${communityMembers.toLocaleString("en-GB")}+ members`
      ),
    },
    {
      key: "product",
      cardTitle: isTodo(productName) ? "The Product" : productName,
      cardText: "Pulls you back to the one thing that matters when you drift.",
      title: isTodo(productName) ? (
        <>
          The product <Placeholder>TODO: name</Placeholder>
        </>
      ) : (
        productName
      ),
      summary: "A focus app for learners and builders in tech.",
      result: "Coming soon",
    },
  ];

  return (
    <section className="cell">
      <h2 className="big">
        Where I <span className="hl">show up.</span>
      </h2>
      <p className="cases-intro">
        The podcast, the community and the product I&apos;m building.{" "}
        <DraftTag />
      </p>
      <div className="cases">
        {cards.map((card) => (
          <div className="case" key={card.key}>
            <div className="card">
              <div className="card-title">{card.cardTitle}</div>
              <p>{card.cardText}</p>
            </div>
            <h3>{card.title}</h3>
            <div className="s">{card.summary}</div>
            <div className="r">{card.result}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
