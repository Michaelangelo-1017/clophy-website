/**
 * Services page content.
 *
 * To update the assessment / discovery-call form:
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

export const OPERATIONS_SYSTEM_EXAMPLES: ServiceCard[] = [
  {
    step: "01",
    title: "Missed Call & Enquiry Capture",
    description:
      "Every missed call is a lead your competitor picks up first. This system catches missed calls and website enquiries, replies instantly, and logs the lead automatically.",
  },
  {
    step: "02",
    title: "Quote Follow Up Automation",
    description:
      "A quote sent and forgotten is a booking lost. This system chases unanswered quotes on a set schedule, until the customer books or says no.",
  },
  {
    step: "03",
    title: "Job Complete Review Request",
    description:
      "Happy customers rarely leave a review unless asked at the right moment. This system requests a Google review automatically once a job is marked complete.",
  },
];

export const HOW_YOU_GET_YOUR_SYSTEM: ServiceCard[] = [
  {
    step: "01",
    title: "Apply",
    description:
      "Fill in a short qualifying form so I understand your industry, team, and the result you are after.",
  },
  {
    step: "02",
    title: "Assessment Call & Report",
    description:
      "A free 30 minute call to map your bottlenecks, followed by a full written report showing exactly what should be built.",
  },
  {
    step: "03",
    title: "Build & Install",
    description:
      "Once we agree scope, your system is built, tested, and installed in 7 to 14 working days, with full documentation and a video walkthrough.",
  },
];

export const CAREPATH360 = {
  oneLiner:
    "A compliance and onboarding platform built for care providers with small admin teams.",
  description:
    "CarePath360 acts as a dedicated staff compliance officer. It keeps staff documents compliant and up to date automatically, gives employees direct access to their own compliance documents so they can manage their own compliance, and simplifies onboarding for new starters in the CarePath360 network.",
  audience:
    "Built for UK care providers with small admin teams who need a reliable way to stay compliant without adding headcount.",
  pricingLabel: "Custom pricing",
  pricingNote: "Book a call to discuss what fits your organisation.",
};
