/**
 * Services page content.
 *
 * To update the assessment form:
 *   - Edit TALLY_FORM_ID (used by /book embed and external links).
 */

export const TALLY_FORM_ID = "A7O4pN";
export const TALLY_FORM_URL = `https://tally.so/r/${TALLY_FORM_ID}`;
export const TALLY_EMBED_URL = `https://tally.so/embed/${TALLY_FORM_ID}?hideTitle=1&transparentBackground=1&dynamicHeight=1`;

export type ServiceCard = {
  step: string;
  title: string;
  description: string;
};

export const PIPELINE_REPORT_ITEMS: string[] = [
  "Your current lead journey, mapped step by step",
  "Where leads leak and the estimated monthly cost",
  "The fixes ranked by impact",
  "The recommended system, tools and build plan",
  "Timeline and investment to build it",
];

export const LEAD_TO_CALL_SYSTEM: ServiceCard[] = [
  {
    step: "01",
    title: "Application and Qualification",
    description:
      "Applications scored against your criteria so you only speak to the right people.",
  },
  {
    step: "02",
    title: "Instant Response and Booking",
    description:
      "Every applicant gets an immediate reply and a booking link.",
  },
  {
    step: "03",
    title: "Reminders and No-Show Recovery",
    description:
      "Sequences that cut no-shows and re-book the ones that slip.",
  },
  {
    step: "04",
    title: "CRM Sync and Pipeline Tracking",
    description:
      "Every lead and call logged automatically in your CRM.",
  },
  {
    step: "05",
    title: "Follow-Up for Undecided Prospects",
    description:
      "Unsold prospects are followed up on a schedule until they buy or decline.",
  },
  {
    step: "06",
    title: "Weekly Reporting",
    description:
      "A simple weekly view of applications, calls, show rate and closes.",
  },
];

export const HOW_YOU_GET_YOUR_SYSTEM: ServiceCard[] = [
  {
    step: "01",
    title: "Apply",
    description:
      "Fill in a short form so I understand your offer, your lead flow and your sales process.",
  },
  {
    step: "02",
    title: "Assessment and Report",
    description:
      "A free 30 minute call, then your written Pipeline Report within 3 working days, walked through on a follow-up call.",
  },
  {
    step: "03",
    title: "Build and Install",
    description:
      "If you want it built, your system is built, tested and installed in 2 to 4 weeks, with documentation and a video walkthrough.",
  },
];

export const WHO_I_WORK_WITH_ITEMS: string[] = [
  "You sell a high-ticket offer, typically £3k or more.",
  "You close clients on sales calls, yourself or with a closer.",
  "You already get consistent applications or enquiries.",
  "You're based in the UK or US.",
];
