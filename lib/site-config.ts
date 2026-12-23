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
  podcastGuests: Maybe<number>;
  podcastLinks: Record<"spotify" | "apple" | "youtube", Maybe<string>>;
  youtubeChannelId: string;
  peopleHelped: Maybe<number>;
  productName: Maybe<string>;
  linkedin: string;
  portrait: string;
  portraitCrop: { x: number; y: number; width: number };
  podcastCover: Maybe<string>;
  communityImage: Maybe<string>;
  productImage: Maybe<string>;
  communityLink: Maybe<string>;
  productLink: Maybe<string>;
  productLive: boolean;
  showDraftTags: boolean;
};

export const siteConfig: SiteConfig = {
  siteName: "Michaelangelo Agbodike",
  description:
    "Podcast host, SaaS founder and community manager. I help ambitious people stay focused and disciplined.",
  location: "Luton, England",
  contactEmail: "michael@clophy.com",

  communityName: "School of Mentors",
  // The site adds a "+" after each number below, so round down.
  communityMembers: 4700,

  podcastName: "Built On Signal",
  podcastEpisodes: 20,
  podcastGuests: 30,
  podcastLinks: {
    spotify: "https://open.spotify.com/show/0344M0h3QjTuHPQtqKzGcI?si=G-hsvPISQ7W-Nu797UGIvA", // full https:// link
    apple: "https://podcasts.apple.com/us/podcast/built-on-signal/id6800382819", // full https:// link
    youtube: "https://www.youtube.com/channel/UC1q-aXjgRsFVdUiMk4USb9w",
  },
  /** Used by lib/youtube.ts to list the latest episodes. */
  youtubeChannelId: "UC1q-aXjgRsFVdUiMk4USb9w",

  peopleHelped: 10,
  productName: "SurfHold",

  linkedin:
    "https://www.linkedin.com/in/michaelangelo-agbodike-a91466263",

  portrait: "/images/portrait.jpg",
  /**
   * Which part of the photo the 4:5 halftone portrait uses, as fractions of
   * the photo's width and height. The height follows from the 4:5 shape.
   */
  portraitCrop: { x: 0.16, y: 0.02, width: 0.66 },
  /** Add the file to public/images, then set "/images/podcast-cover.jpg". */
  podcastCover: "/images/podcast-cover.png",
  /** Pictures in the "My current signals" cards on the home page. */
  communityImage: "/images/community-logo.webp",
  productImage: "/images/surfhold.webp",
  /** Where those cards go when clicked. The podcast card goes to /podcast. */
  communityLink:
    "https://www.skool.com/schoolofmentors/about?ref=f44140d54b0542eabd12ae58c573bb48",
  productLink: "https://project-dc-landing-page.vercel.app/",
  /** While false, the product card says "Coming soon" and is not a link. */
  productLive: false,

  /**
   * Shows small "draft" tags next to copy you have not signed off yet.
   * Set to false once you are happy with the wording. TODO tags stay.
   */
  showDraftTags: false,
};

/** Names in the scrolling strip on the home page. */
export const guests: Maybe<string>[] = [
  "Stella",
  "Belita Ribeiro",
  "Paulo Alarcon",
  "Jaiden Herrera",
  "Joshua Mermelstein",
  "Matt Karakilic",
  "Heavenly Doms",
  "Riddhima Goel",
  "Virginia Buika",
  "Dave Cook",
  "Kim Wong",
  "Chaz Horn",
  "Monika Wiosna",
  "Dominic Fonseca",
  "Tony Fonseca",
  "Peter Ikolo",
  "Peggy Woods",
  "Sebastian Montes",
  "Una Musiwacho",
  "Jovi Stevenson",
  "Seyi Soetan",
  "Chivunda Moses",
  "Dominique Lafrance",
  "Tamar Lovindeer-Robinson",
  "Aurele Denis",
  "Yufeng Yuan",
  "Oluyemisi Adebiyi",
  "Kenny Duran",
  "Kurtis Mercer",
  "Stephen Kelly",
  "Justin Knowles",
  "Jose Gonzalez",
  "Nicolas Larrosa Gomez",
  "Jay Fernando",
  "Mike Cofone",
  "Richard Taty",
  "Tobi Ogunbekun",
  "Rebekah Taylor",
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
