import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { DraftTag, Placeholder } from "@/components/shared/Placeholder";
import { isTodo, siteConfig, type Maybe } from "@/lib/site-config";

type CaseCard = {
  key: "podcast" | "community" | "product";
  image: Maybe<string>;
  alt: string;
  /** Null when the card should not be a link. */
  href: Maybe<string> | null;
  title: ReactNode;
  summary: string;
  result: ReactNode;
  affiliate?: boolean;
};

/** Makes the whole card a link. Other sites open in a new tab. */
function CaseLink({
  href,
  affiliate,
  children,
}: {
  href: Maybe<string> | null;
  affiliate?: boolean;
  children: ReactNode;
}) {
  if (!href || isTodo(href)) return <div className="case">{children}</div>;
  if (href.startsWith("/")) {
    return (
      <Link className="case" href={href}>
        {children}
      </Link>
    );
  }
  return (
    <a
      className="case"
      href={href}
      target="_blank"
      rel={affiliate ? "noopener sponsored" : "noopener"}
    >
      {children}
      <span className="sr">(opens in a new tab)</span>
    </a>
  );
}

export function CaseCards() {
  const {
    communityName,
    communityMembers,
    podcastEpisodes,
    podcastGuests,
    podcastCover,
    communityImage,
    productImage,
    communityLink,
    productLink,
    productLive,
    productName,
  } = siteConfig;

  const cards: CaseCard[] = [
    {
      key: "podcast",
      image: podcastCover,
      alt: "Podcast cover art",
      href: "/podcast",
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
      key: "product",
      image: productImage,
      alt: "Product logo",
      href: productLive ? productLink : null,
      title: isTodo(productName) ? (
        <>
          The product <Placeholder>TODO: name</Placeholder>
        </>
      ) : (
        productName
      ),
      summary: "A focus app for learners and builders in tech.",
      result: productLive ? "Out now" : "Coming soon",
    },
    {
      key: "community",
      image: communityImage,
      alt: "Community logo",
      href: communityLink,
      affiliate: true,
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
  ];

  return (
    <section className="cell">
      <h2 className="big">
        My current <span className="hl">signals.</span>
      </h2>
      <p className="cases-intro">
        The podcast, the product I&apos;m building and the community.{" "}
        <DraftTag />
      </p>
      <div className="cases">
        {cards.map((card) => (
          <CaseLink href={card.href} affiliate={card.affiliate} key={card.key}>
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
            <h3>
              {card.title}
              {!card.href || isTodo(card.href) ? null : (
                <svg className="go" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 12 12 4M5.5 4H12v6.5" />
                </svg>
              )}
            </h3>
            <div className="s">{card.summary}</div>
            <div className="r">{card.result}</div>
            {card.affiliate && !isTodo(card.href) ? (
              <small className="aff">Affiliate link</small>
            ) : null}
          </CaseLink>
        ))}
      </div>
    </section>
  );
}
