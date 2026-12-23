/**
 * YouTube Data API v3 helper.
 *
 * Resolves the podcast channel by ID, grabs the uploads playlist,
 * filters out Shorts by duration, and returns the latest long-form videos.
 *
 * Used server-side only. Keep YOUTUBE_API_KEY out of client bundles.
 */

import { siteConfig } from "@/lib/site-config";

export type YouTubeVideo = {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  thumbnail: string;
  url: string;
};

const CHANNEL_ID = siteConfig.youtubeChannelId;
const REVALIDATE_SECONDS = 60 * 60 * 6; // 6 hours

/**
 * YouTube Shorts can be up to 3 minutes. Anything at or under this
 * threshold is treated as a Short and excluded from the feed.
 */
const MAX_SHORT_DURATION_SECONDS = 180;

/** How many recent uploads to inspect before filtering down to `limit`. */
const PLAYLIST_FETCH_SIZE = 100;

async function resolveUploadsPlaylistId(
  apiKey: string,
): Promise<string | null> {
  const url = new URL("https://www.googleapis.com/youtube/v3/channels");
  url.searchParams.set("part", "contentDetails");
  url.searchParams.set("id", CHANNEL_ID);
  url.searchParams.set("key", apiKey);

  const res = await fetch(url.toString(), {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) return null;
  const data = (await res.json()) as {
    items?: Array<{
      id: string;
      contentDetails?: { relatedPlaylists?: { uploads?: string } };
    }>;
  };
  const item = data.items?.[0];
  return item?.contentDetails?.relatedPlaylists?.uploads ?? null;
}

/** Parse YouTube ISO-8601 durations like PT1M30S or PT45S into seconds. */
function parseDurationSeconds(iso: string): number {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;
  const hours = Number(match[1] ?? 0);
  const minutes = Number(match[2] ?? 0);
  const seconds = Number(match[3] ?? 0);
  return hours * 3600 + minutes * 60 + seconds;
}

async function fetchVideoDurations(
  apiKey: string,
  videoIds: string[],
): Promise<Map<string, number>> {
  const durations = new Map<string, number>();
  if (videoIds.length === 0) return durations;

  const url = new URL("https://www.googleapis.com/youtube/v3/videos");
  url.searchParams.set("part", "contentDetails");
  url.searchParams.set("id", videoIds.join(","));
  url.searchParams.set("key", apiKey);

  const res = await fetch(url.toString(), {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) return durations;

  const data = (await res.json()) as {
    items?: Array<{
      id: string;
      contentDetails?: { duration?: string };
    }>;
  };

  for (const item of data.items ?? []) {
    const duration = item.contentDetails?.duration;
    if (duration) {
      durations.set(item.id, parseDurationSeconds(duration));
    }
  }

  return durations;
}

export async function fetchLatestVideos(
  limit = 6,
): Promise<YouTubeVideo[] | null> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) return null;

  try {
    const uploadsPlaylistId = await resolveUploadsPlaylistId(apiKey);
    if (!uploadsPlaylistId) return null;

    const url = new URL("https://www.googleapis.com/youtube/v3/playlistItems");
    url.searchParams.set("part", "snippet");
    url.searchParams.set(
      "maxResults",
      String(Math.min(PLAYLIST_FETCH_SIZE, 50)),
    );
    url.searchParams.set("playlistId", uploadsPlaylistId);
    url.searchParams.set("key", apiKey);

    const res = await fetch(url.toString(), {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      items?: Array<{
        snippet: {
          title: string;
          description: string;
          publishedAt: string;
          resourceId: { videoId: string };
          thumbnails: {
            maxres?: { url: string };
            high?: { url: string };
            medium?: { url: string };
            default?: { url: string };
          };
        };
      }>;
    };

    const items = data.items ?? [];
    const videoIds = items.map((it) => it.snippet.resourceId.videoId);
    const durations = await fetchVideoDurations(apiKey, videoIds);

    const longForm = items
      .filter((it) => {
        const id = it.snippet.resourceId.videoId;
        const seconds = durations.get(id) ?? 0;
        const title = it.snippet.title.toLowerCase();
        if (title.includes("#shorts") || title.includes("#short")) return false;
        return seconds > MAX_SHORT_DURATION_SECONDS;
      })
      .slice(0, limit)
      .map((it) => {
        const videoId = it.snippet.resourceId.videoId;
        const thumb =
          it.snippet.thumbnails.maxres?.url ??
          it.snippet.thumbnails.high?.url ??
          it.snippet.thumbnails.medium?.url ??
          it.snippet.thumbnails.default?.url ??
          "";
        return {
          id: videoId,
          title: it.snippet.title,
          description: it.snippet.description,
          publishedAt: it.snippet.publishedAt,
          thumbnail: thumb,
          url: `https://www.youtube.com/watch?v=${videoId}`,
        };
      });

    return longForm;
  } catch {
    return null;
  }
}
