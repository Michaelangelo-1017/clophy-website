import Image from "next/image";
import type { ReactNode } from "react";
import { DraftTag, Placeholder } from "@/components/shared/Placeholder";
import { isTodo, siteConfig, type Maybe } from "@/lib/site-config";

type CaseCard = {
  key: "podcast" | "community" | "product";
  image: Maybe<string>;
  alt: string;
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
    podcastCover,
    communityImage,
    productImage,
    productName,
  } = siteConfig;

  const cards: CaseCard[] = [
    {
      key: "podcast",
      image: podcastCover,
      alt: "Podcast cover art",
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
      image: communityImage,
      alt: "Community logo",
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
      image: productImage,
      alt: "Product logo",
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
            <div className={`card card-${card.key}`}>
              {isTodo(card.image) ? (
                <Placeholder>TODO: picture</Placeholder>
              ) : (
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 860px) 100vw, 640px"
                />
              )}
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
