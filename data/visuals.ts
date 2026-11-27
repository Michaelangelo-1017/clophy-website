/**
 * Content for visual overhaul components.
 * Edit copy here — components read from this file.
 */

/** Empty until you add a YouTube/Loom URL. */
export const STORY_VIDEO_URL = "";

export const STORY_VIDEO_CAPTION =
  "Why I build lead-to-call systems for coaches and consultants.";

export const STORY_SHORT_HOME = [
  "Coaches had the leads. They wanted the booked calls.",
  "Everything in between was manual and tedious.",
  "So I built a done-for-you system that does it for them.",
] as const;

export const STORY_SHORT_ABOUT = [
  "I lead thousands of entrepreneurs in School of Hard Knocks.",
  "Coaches kept getting stuck turning leads into booked calls.",
  "So I built a system that runs that pipeline for them.",
] as const;

export const STORY_FULL_HOME = [
  "Coaches and consultants are some of the hardest working people in the world, and they actively help other people grow.",
  "I'm the community manager of School of Hard Knocks, one of the largest communities of entrepreneurs in the world. I lead over 5,000 of them, and I've spoken with thousands.",
  "I kept hearing the same thing. They had the leads. They wanted the booked calls. But everything in between was manual. Replying, scheduling, reminding, chasing. It was so tedious it became a job on its own.",
  "So I started helping some of them in my own time. One went from not knowing how to build a landing page to hosting their first webinar. Others came on my podcast to share their story.",
  "Every time, it was the same problem. Too much time spent turning a lead into a booked call, and a booked call into a paying client.",
  "So I built a done-for-you system that does it for you. A lead comes in and becomes a client, and you don't have to lift a finger.",
] as const;

export const STORY_FULL_ABOUT = [
  "Coaches and consultants are some of the hardest working people in the world, and they actively help other people grow.",
  "I'm the community manager of School of Hard Knocks, one of the largest communities of entrepreneurs in the world. I lead over 5,000 entrepreneurs from different backgrounds and cultures, and I've spoken with thousands of them.",
  "A lot of them were coaches, and almost all of them were stuck on the same thing. They wanted to turn leads into booked calls, and booked calls into revenue. But the day-to-day work behind it was so tedious and manual that it ate their week.",
  "So I started helping some of them in my own time. One went from not knowing how to create a landing page to hosting their first webinar. Plenty of others came on my podcast to share their story, so the next person could learn from it.",
  "The pattern never changed. They were spending way too much time turning a lead into a client.",
  "So I built a done-for-you system that automates your pipeline. A lead comes in, gets booked, gets followed up, and becomes a client, without you lifting a finger.",
  "If that's the problem you're dealing with, let's look at your pipeline together. The assessment is free.",
] as const;

export type PipelineNode = {
  id: string;
  label: string;
  detail: string;
};

export const PIPELINE_NODES: PipelineNode[] = [
  {
    id: "application",
    label: "Application",
    detail: "Every application is captured automatically.",
  },
  {
    id: "qualified",
    label: "Qualified",
    detail: "Scored against your criteria.",
  },
  {
    id: "booked",
    label: "Booked",
    detail: "Instant reply and booking link.",
  },
  {
    id: "reminded",
    label: "Reminded",
    detail: "Reminders cut no-shows, no-shows get re-booked.",
  },
  {
    id: "followed-up",
    label: "Followed Up",
    detail: "Undecided prospects are followed up until they decide.",
  },
  {
    id: "client",
    label: "Client",
    detail: "Logged in your CRM and ready to start.",
  },
];

export const MINI_PIPELINE_NODES = [
  { id: "lead", label: "Lead" },
  { id: "booked", label: "Booked" },
  { id: "client", label: "Client" },
] as const;

export const HERO_CHIPS = [
  {
    id: "qualified",
    title: "Qualified Applications",
    line: "Scored against your criteria.",
    icon: "ClipboardCheck",
  },
  {
    id: "noshow",
    title: "No-Show Recovery",
    line: "Reminders bring them back.",
    icon: "UserRoundCheck",
  },
  {
    id: "followup",
    title: "Follow-Up That Never Stops",
    line: "Nurtured until they decide.",
    icon: "RefreshCw",
  },
] as const;

export const WHO_CHIPS = [
  {
    id: "ticket",
    title: "High-ticket offer",
    line: "Typically £3k or more.",
    icon: "BadgePoundSterling",
  },
  {
    id: "calls",
    title: "Closes on calls",
    line: "You or a closer.",
    icon: "PhoneCall",
  },
  {
    id: "flow",
    title: "Steady lead flow",
    line: "Consistent applications.",
    icon: "Workflow",
  },
  {
    id: "geo",
    title: "UK or US based",
    line: "Where I work today.",
    icon: "Globe2",
  },
] as const;

export const WHO_NOT_FIT =
  "Not there yet? Follow on YouTube and come back when it is.";

export const LEAK_TODAY = [
  { id: "cold", label: "Cold applications" },
  { id: "noshow", label: "No-shows" },
  { id: "slow", label: "Slow follow-up" },
] as const;

export const LEAK_WITH_CLOPHY = [
  { id: "capture", label: "Captured" },
  { id: "booked", label: "Booked" },
  { id: "client", label: "Client" },
] as const;

export const REPORT_PAGES = [
  {
    id: "journey",
    tab: "Your lead journey",
    title: "Your lead journey",
    lines: [
      "Sample map of how leads reach you today.",
      "Each step labelled from enquiry to call.",
    ],
  },
  {
    id: "leaks",
    tab: "Where leads leak",
    title: "Where leads leak",
    lines: [
      "Sample leak points marked on your path.",
      "Illustrative cost of drop-off, not real data.",
    ],
  },
  {
    id: "plan",
    tab: "Your build plan",
    title: "Your build plan",
    lines: [
      "Sample system scope and timeline.",
      "Tools and install steps, written for you.",
    ],
  },
] as const;

export const REPORT_ICON_CARDS = [
  {
    id: "map",
    title: "Lead journey",
    line: "Mapped step by step.",
    icon: "Map",
  },
  {
    id: "leaks",
    title: "Leak points",
    line: "Where revenue drops out.",
    icon: "Droplets",
  },
  {
    id: "fixes",
    title: "Ranked fixes",
    line: "Highest impact first.",
    icon: "ListOrdered",
  },
  {
    id: "system",
    title: "Build plan",
    line: "Tools and scope.",
    icon: "Boxes",
  },
  {
    id: "timeline",
    title: "Timeline",
    line: "When it goes live.",
    icon: "CalendarRange",
  },
] as const;

export const ASSESSMENT_STEPS = [
  {
    id: "apply",
    title: "Apply",
    line: "Short form on your offer and flow.",
    timing: null as string | null,
    icon: "FileInput",
  },
  {
    id: "call",
    title: "Call",
    line: "I learn how leads reach you.",
    timing: "30 minutes",
    icon: "Phone",
  },
  {
    id: "report",
    title: "Report",
    line: "Written Pipeline Report, yours to keep.",
    timing: "Within 3 working days",
    icon: "FileText",
  },
] as const;

export const LEAD_MODULES = [
  {
    id: "app-qual",
    title: "Application & Qualification",
    line: "Scored against your criteria.",
    nodeId: "qualified",
    icon: "ClipboardCheck",
  },
  {
    id: "instant",
    title: "Instant Response & Booking",
    line: "Reply and booking link, fast.",
    nodeId: "booked",
    icon: "Zap",
  },
  {
    id: "remind",
    title: "Reminders & No-Show Recovery",
    line: "Cut no-shows, re-book the rest.",
    nodeId: "reminded",
    icon: "BellRing",
  },
  {
    id: "crm",
    title: "CRM Sync & Tracking",
    line: "Every lead and call logged.",
    nodeId: "client",
    icon: "Database",
  },
  {
    id: "follow",
    title: "Follow-Up for Undecided",
    line: "Until they buy or decline.",
    nodeId: "followed-up",
    icon: "RefreshCw",
  },
  {
    id: "report",
    title: "Weekly Reporting",
    line: "Applications, calls, closes.",
    nodeId: "client",
    icon: "BarChart3",
  },
] as const;

export const BUILD_TIMELINE = {
  label: "2 to 4 weeks",
  items: [
    {
      id: "docs",
      title: "Documentation",
      line: "How your system runs.",
      icon: "BookOpen",
    },
    {
      id: "walkthrough",
      title: "Video walkthrough",
      line: "Install explained clearly.",
      icon: "Video",
    },
  ],
} as const;

export type ProofItem = {
  id: string;
  src: string;
  alt: string;
  label: string;
  kind: "logo" | "photo" | "cover" | "guest";
};

export const PROOF_COMMUNITY: ProofItem[] = [
  {
    id: "logo",
    src: "/images/proof/community-logo.png",
    alt: "School of Hard Knocks logo",
    label: "Community of 5,000+ entrepreneurs",
    kind: "logo",
  },
  {
    id: "c1",
    src: "/images/proof/community-1.jpg",
    alt: "Community proof image 1",
    label: "Community",
    kind: "photo",
  },
  {
    id: "c2",
    src: "/images/proof/community-2.jpg",
    alt: "Community proof image 2",
    label: "Community",
    kind: "photo",
  },
  {
    id: "c3",
    src: "/images/proof/community-3.jpg",
    alt: "Community proof image 3",
    label: "Community",
    kind: "photo",
  },
];

export const PROOF_PODCAST: ProofItem[] = [
  {
    id: "cover",
    src: "/images/proof/podcast-cover.jpg",
    alt: "Built On Signal podcast cover",
    label: "The podcast",
    kind: "cover",
  },
  {
    id: "g1",
    src: "/images/proof/guest-1.jpg",
    alt: "Podcast guest 1",
    label: "Guest",
    kind: "guest",
  },
  {
    id: "g2",
    src: "/images/proof/guest-2.jpg",
    alt: "Podcast guest 2",
    label: "Guest",
    kind: "guest",
  },
  {
    id: "g3",
    src: "/images/proof/guest-3.jpg",
    alt: "Podcast guest 3",
    label: "Guest",
    kind: "guest",
  },
];

export const FOUNDER_HERO_SRC = "/images/proof/founder-hero.jpg";
export const FOUNDER_FALLBACK_SRC = "/images/founder.jpg";

/** Custom event name for cross-component pipeline highlights. */
export const PIPELINE_HIGHLIGHT_EVENT = "clophy:pipeline-highlight";
