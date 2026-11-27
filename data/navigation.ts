export type NavLink = {
  label: string;
  href: string;
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Built On Signal", href: "/built-on-signal" },
  { label: "Contact", href: "/contact" },
];

export const BOOK_LINK = { label: "Free Assessment", href: "/book" };

export const BUILT_ON_SIGNAL_LINK = {
  label: "Become a guest",
  href: "https://calendar.app.google/wCE65G1983abGV2K9",
};

export const FOOTER_GROUPS: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
    ],
  },
  {
    heading: "Services",
    links: [
      {
        label: "Pipeline Assessment",
        href: "/services#pipeline-assessment",
      },
      {
        label: "Lead-to-Call System",
        href: "/services#lead-to-call-system",
      },
      { label: "Free Assessment", href: "/book" },
    ],
  },
  {
    heading: "Built On Signal",
    links: [
      {
        label: "Built On Signal",
        href: "/built-on-signal",
      },
      {
        label: "YouTube channel",
        href: "https://www.youtube.com/channel/UC1q-aXjgRsFVdUiMk4USb9w",
      },
      {
        label: "LinkedIn profile",
        href: "https://www.linkedin.com/in/michaelangelo-agbodike-a91466263",
      },
    ],
  },
];

export const CONTACT_DETAILS = {
  phone: "07448022179",
  phoneInternational: "+447448022179",
  email: "michael@clophy.com",
  whatsapp: "https://wa.me/447448022179",
  googleCalendar: "https://calendar.app.google/ADr4Swhy5GZa7UV67",
  youtube: "https://www.youtube.com/channel/UC1q-aXjgRsFVdUiMk4USb9w",
  linkedin: "https://www.linkedin.com/in/michaelangelo-agbodike-a91466263",
};
