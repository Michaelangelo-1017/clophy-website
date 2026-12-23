import { Bodoni_Moda } from "next/font/google";
import Link from "next/link";
import { HeroPhoto } from "@/components/home/HeroPhoto";
import { TickRing } from "@/components/shared/TickRing";
import { isTodo, podcastLabel, siteConfig } from "@/lib/site-config";

const headline = Bodoni_Moda({
  subsets: ["latin"],
  weight: "500",
  style: ["normal", "italic"],
});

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
          <span>
            productive.
            <svg viewBox="0 0 320 24" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 15C48 3 98 1 152 9S262 21 318 4C268 25 206 22 150 14S50 8 2 15Z" />
            </svg>
          </span>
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
      <HeroPhoto
        src={podcastCover}
        alt={`${podcastLabel} podcast cover, with ${siteName}`}
      />
    </header>
  );
}
