import Link from "next/link";
import { HeroPhoto } from "@/components/home/HeroPhoto";
import { Swash } from "@/components/shared/Swash";
import { TickRing } from "@/components/shared/TickRing";
import { headline } from "@/lib/fonts";
import { isTodo, podcastLabel, siteConfig } from "@/lib/site-config";

export function Hero() {
  const { communityName, podcastCover, productName, siteName } = siteConfig;
  const community = isTodo(communityName) ? "a community" : communityName;
  const product = isTodo(productName) ? "a focus app" : productName;
  return (
    <header className="cell hero">
      <div className="hero-copy">
        <h1 className={headline.className}>
          Busy isn&apos;t
          <br />
          <Swash>productive.</Swash>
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
          I learned that the hard way. Now I host {podcastLabel}, I&apos;m
          building {product} and I manage {community}, to help ambitious people
          focus on the one thing that matters.
        </p>
      </div>
      <HeroPhoto
        src={podcastCover}
        alt={`${podcastLabel} podcast cover, with ${siteName}`}
      />
    </header>
  );
}
