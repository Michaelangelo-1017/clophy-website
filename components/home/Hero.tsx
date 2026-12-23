import Link from "next/link";
import { HeroPhoto } from "@/components/home/HeroPhoto";
import { TickRing } from "@/components/shared/TickRing";
import { isTodo, podcastLabel, siteConfig } from "@/lib/site-config";

export function Hero() {
  const { communityName, portrait, productName, siteName } = siteConfig;
  const community = isTodo(communityName) ? "a community" : communityName;
  const product = isTodo(productName) ? "a focus app" : productName;
  return (
    <header className="cell hero">
      <div className="hero-copy">
        <h1>
          Busy isn&apos;t
          <br />
          <span>productive.</span>
        </h1>
        <div className="dialwrap">
          <Link className="dial" href="/podcast">
            <TickRing
              count={80}
              radius={100}
              minor={7}
              major={14}
              minorColor="#CFCFD5"
              majorColor="#C8952E"
            />
            <div>
              Listen to the <em>Podcast</em>
            </div>
          </Link>
        </div>
        <p className="lead">
          I learned that the hard way. Now I host {podcastLabel}, manage{" "}
          {community} and I&apos;m building {product}, to help ambitious people
          focus on the one thing that matters.
        </p>
      </div>
      <HeroPhoto src={portrait} alt={siteName} />
    </header>
  );
}
