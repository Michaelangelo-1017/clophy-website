import Image from "next/image";
import type { CSSProperties } from "react";
import { ClosingCard } from "@/components/home/ClosingCard";
import { Placeholder } from "@/components/shared/Placeholder";
import { pageMetadata } from "@/lib/metadata";
import { PODCAST_APPS } from "@/lib/podcast-apps";
import { isTodo, podcastLabel, siteConfig } from "@/lib/site-config";
import { fetchLatestVideos } from "@/lib/youtube";

export const metadata = pageMetadata({
  title: "Podcast",
  description:
    "Honest conversations with founders, coaches and builders on staying focused and disciplined. Listen on Spotify, Apple Podcasts or YouTube.",
  path: "/podcast",
});

const EPISODE_COUNT = 6;

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function PodcastPage() {
  const videos = await fetchLatestVideos(EPISODE_COUNT);
  const { podcastCover, podcastLinks } = siteConfig;

  return (
    <>
      <section className="cell page-head listen">
        <div className="cover">
          {isTodo(podcastCover) ? (
            <div>
              {podcastLabel}
              <Placeholder>TODO: cover art</Placeholder>
            </div>
          ) : (
            <Image
              src={podcastCover}
              alt={`${podcastLabel} cover art`}
              fill
              priority
              // Wider than the 320px box, so landscape art stays sharp when cropped.
              sizes="640px"
            />
          )}
        </div>
        <div>
          <span className="tag">The podcast</span>
          <h1>{podcastLabel}</h1>
          <p>
            Honest conversations with founders, coaches and builders on staying
            focused.
          </p>
          <div className="btns">
            {PODCAST_APPS.map(({ key, label, color, ink, path }) => {
              const href = podcastLinks[key];
              return isTodo(href) ? (
                <span className="pill off" key={key}>
                  {label} <Placeholder>TODO: link</Placeholder>
                </span>
              ) : (
                <a
                  className="pill app"
                  key={key}
                  href={href}
                  style={{ "--app": color, "--ink": ink } as CSSProperties}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={path} />
                  </svg>
                  {label}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cell">
        <h2 className="big">
          Latest <span className="hl">episodes.</span>
        </h2>
        <div className="eps">
          {videos?.length
            ? videos.map((video) => (
                <a
                  className="ep"
                  key={video.id}
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="thumb">
                    {video.thumbnail ? (
                      <Image
                        src={video.thumbnail}
                        alt=""
                        fill
                        sizes="(max-width: 860px) 100vw, 320px"
                      />
                    ) : null}
                  </div>
                  <h3>{video.title}</h3>
                  <time dateTime={video.publishedAt}>
                    {formatDate(video.publishedAt)}
                  </time>
                </a>
              ))
            : [1, 2, 3].map((n) => (
                <div className="ep" key={n}>
                  <div className="thumb">
                    <Placeholder>TODO: episode</Placeholder>
                  </div>
                  <h3>Episode title {n}</h3>
                  <small>Date</small>
                </div>
              ))}
        </div>
      </section>

      <ClosingCard />
    </>
  );
}
