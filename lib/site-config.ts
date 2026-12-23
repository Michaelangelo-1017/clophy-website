/**
 * Everything you are likely to edit lives in this file.
 *
 * Any value still set to TODO shows up on the site as a dashed tag, so
 * nothing invented can ship by accident. Replace TODO with the real value
 * and the tag disappears.
 */

export const TODO = "TODO" as const;
export type Todo = typeof TODO;
export type Maybe<T> = T | Todo;

export function isTodo(value: unknown): value is Todo {
  return value === TODO;
}

export const SITE_URL = "https://www.clophy.com";

type SiteConfig = {
  siteName: string;
  description: string;
  location: string;
  contactEmail: string;
  communityName: Maybe<string>;
  communityMembers: Maybe<number>;
  podcastName: Maybe<string>;
  podcastEpisodes: Maybe<number>;
  podcastLinks: Record<"spotify" | "apple" | "youtube", Maybe<string>>;
  youtubeChannelId: string;
  installsCount: Maybe<number>;
  productName: Maybe<string>;
  linkedin: string;
  portrait: string;
  portraitCrop: { x: number; y: number; width: number };
  podcastCover: Maybe<string>;
  showDraftTags: boolean;
};

export const siteConfig: SiteConfig = {
  siteName: "Michaelangelo Agbodike",
  description:
    "Podcast host, community manager and SaaS founder. I help ambitious people stay focused and disciplined.",
  location: "Luton, England",
  contactEmail: "michael@clophy.com",

  communityName: "School of Mentors",
  communityMembers: TODO, // number, e.g. 4900

  podcastName: "Built On Signal",
  podcastEpisodes: TODO, // number
  podcastLinks: {
    spotify: TODO, // full https:// link
    apple: TODO, // full https:// link
    youtube: "https://www.youtube.com/channel/UC1q-aXjgRsFVdUiMk4USb9w",
  },
  /** Used by lib/youtube.ts to list the latest episodes. */
  youtubeChannelId: "UC1q-aXjgRsFVdUiMk4USb9w",

  installsCount: TODO, // number
  productName: TODO,

  linkedin:
    "https://www.linkedin.com/in/michaelangelo-agbodike-a91466263",

  portrait: "/images/portrait.jpg",
  /**
   * Which part of the photo the 4:5 halftone portrait uses, as fractions of
   * the photo's width and height. The height follows from the 4:5 shape.
   */
  portraitCrop: { x: 0.16, y: 0.02, width: 0.66 },
  /** Add the file to public/images, then set "/images/podcast-cover.jpg". */
  podcastCover: TODO,

  /**
   * Shows small "draft" tags next to copy you have not signed off yet.
   * Set to false once you are happy with the wording. TODO tags stay.
   */
  showDraftTags: true,
};

/** Names in the scrolling strip on the home page. */
export const guests: Maybe<string>[] = [
  TODO,
  TODO,
  TODO,
  TODO,
  TODO,
  TODO,
  TODO,
  TODO,
];

export const ENQUIRY_TYPES = [
  "Speaking",
  "Podcast guest",
  "Collaboration",
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Podcast", href: "/podcast" },
  { label: "Contact", href: "/contact" },
];

/** Text to use where a tag will not fit, such as inside a sentence. */
export const podcastLabel = isTodo(siteConfig.podcastName)
  ? "the podcast"
  : siteConfig.podcastName;
