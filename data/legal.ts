import type { LegalSection } from "@/components/legal/LegalPage";

export const LEGAL_EFFECTIVE_DATE = "2 October 2026";

export const PRIVACY_INTRO = [
  "This Privacy Policy explains how Clophy (“Clophy”, “we”, “us”, or “our”) collects, uses, stores, and shares personal data when you visit https://www.clophy.com (the “Website”), contact us, submit enquiry or qualification forms, or otherwise interact with our services.",
  "We process personal data in accordance with the United Kingdom General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018. For the purposes of those laws, Clophy is the data controller.",
  "If you do not agree with this Privacy Policy, please do not use the Website or submit personal data to us.",
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      "Clophy is a sole-trader business operated by Michaelangelo Agbodike, based in Luton, England. We provide operations automation systems, related digital services, and publicly documented founder content under the Built On Signal brand.",
      "Contact for privacy matters: michael@clophy.com.",
    ],
  },
  {
    heading: "Personal data we collect",
    paragraphs: [
      "Depending on how you interact with us, we may collect and process the following categories of personal data:",
    ],
    bullets: [
      "Identity and contact data: name, email address, telephone number, business name, and any other details you choose to provide.",
      "Enquiry and qualification data: information submitted via our contact form, Tally discovery-call qualification form, or communications by email, telephone, or WhatsApp.",
      "Booking data: date, time, and related scheduling information when you book a call through Google Calendar or other scheduling tools we link to.",
      "Communication content: the substance of messages, call notes, and follow-up correspondence.",
      "Technical and usage data: IP address, browser type, device information, pages visited, referring URLs, and approximate location derived from IP, as collected by our hosting provider and embedded third-party tools.",
      "Public social data: information you make publicly available on platforms you choose to engage with in connection with Built On Signal (for example YouTube or LinkedIn), where relevant to displaying or linking to that content.",
    ],
  },
  {
    heading: "How we collect personal data",
    bullets: [
      "Directly from you when you complete forms, book a call, email us, call us, or message us on WhatsApp.",
      "Automatically when you browse the Website, including through cookies, server logs, and similar technologies operated by us or our processors.",
      "From third-party platforms that host forms, bookings, or embeds you choose to use (including Tally and Google).",
    ],
  },
  {
    heading: "Purposes and lawful bases",
    paragraphs: [
      "We process personal data only where we have a lawful basis under UK GDPR. The principal purposes and bases are as follows:",
    ],
    bullets: [
      "To respond to enquiries and provide requested information or services — performance of a contract or steps taken at your request prior to entering a contract (Article 6(1)(b)), and/or our legitimate interests in operating and growing the business (Article 6(1)(f)).",
      "To qualify prospective clients for a discovery or assessment call and to schedule that call — Article 6(1)(b) and/or Article 6(1)(f).",
      "To administer, improve, and secure the Website — legitimate interests (Article 6(1)(f)).",
      "To comply with legal or regulatory obligations — legal obligation (Article 6(1)(c)).",
      "Where we send optional marketing communications, we will do so only with your consent where required (Article 6(1)(a)), or otherwise in accordance with applicable electronic marketing rules. You may withdraw consent at any time.",
    ],
  },
  {
    heading: "Third parties and processors",
    paragraphs: [
      "We use trusted service providers to operate the Website and related workflows. These providers process personal data on our behalf or as independent controllers, depending on the service:",
    ],
    bullets: [
      "Vercel — website hosting and delivery.",
      "n8n — automation workflow that receives contact-form submissions from our server.",
      "Tally — discovery-call qualification form embedded on the Website.",
      "Google — Google Calendar appointment scheduling linked after qualification or from certain pages.",
      "YouTube (Google) — retrieval and display of public video metadata on the Built On Signal page; watching videos on YouTube is subject to Google’s terms and privacy policy.",
      "WhatsApp / Meta — if you contact us via WhatsApp.",
      "Email and telecommunications providers — for ordinary business communications.",
    ],
    closing:
      "Some pages may also link to third-party services such as CarePath360 scheduling tools. Those services are governed by their own privacy notices. We encourage you to review the privacy policies of any third party before submitting information to them.",
  },
  {
    heading: "International transfers",
    paragraphs: [
      "Some of our providers may process or store personal data outside the United Kingdom. Where personal data is transferred internationally, we take steps designed to ensure an appropriate level of protection, including reliance on adequacy regulations or appropriate transfer mechanisms required by UK data protection law, where applicable.",
    ],
  },
  {
    heading: "Retention",
    paragraphs: [
      "We retain personal data only for as long as necessary for the purposes set out in this Privacy Policy, including to provide services, resolve disputes, enforce agreements, and meet legal, accounting, or reporting requirements.",
      "Enquiry and lead records are typically retained for up to twenty-four (24) months unless a longer period is required for an active client relationship, legal claim, or statutory obligation. Technical logs may be retained for shorter periods in accordance with our hosting provider’s practices.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: [
      "Subject to applicable exemptions, you have the right to:",
    ],
    bullets: [
      "Request access to your personal data.",
      "Request rectification of inaccurate or incomplete personal data.",
      "Request erasure of your personal data.",
      "Request restriction of processing.",
      "Object to processing based on legitimate interests.",
      "Request data portability, where applicable.",
      "Withdraw consent where processing is based on consent.",
      "Lodge a complaint with the Information Commissioner’s Office (ICO) at https://ico.org.uk/.",
    ],
    closing:
      "To exercise your rights, contact michael@clophy.com. We may need to verify your identity before fulfilling a request.",
  },
  {
    heading: "Cookies and similar technologies",
    paragraphs: [
      "The Website may use strictly necessary cookies and similar technologies required for security, load balancing, and basic functionality. Embedded third-party tools (including Tally and, if you interact with YouTube content, Google) may set their own cookies or use local storage subject to their policies.",
      "Where non-essential cookies are used in future, we will provide appropriate notice and obtain consent where required by law. You can control cookies through your browser settings; blocking some cookies may affect Website functionality.",
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "We implement appropriate technical and organisational measures designed to protect personal data against unauthorised access, loss, misuse, or alteration. No method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "Children",
    paragraphs: [
      "Our services are directed to business owners and professionals. We do not knowingly collect personal data from children under sixteen (16). If you believe we have collected such data, please contact us and we will take appropriate steps to delete it.",
    ],
  },
  {
    heading: "Changes to this Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time. The “Effective date” at the top of this page will be revised when changes are published. Continued use of the Website after changes take effect constitutes acknowledgement of the updated policy, to the extent permitted by law.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "For questions about this Privacy Policy or our data practices, contact: Michaelangelo Agbodike, Clophy, Luton, England — michael@clophy.com.",
    ],
  },
];

export const TERMS_INTRO = [
  "These Terms of Service (“Terms”) govern your access to and use of https://www.clophy.com (the “Website”) and, as applicable, related services offered by Clophy (“Clophy”, “we”, “us”, or “our”).",
  "By accessing or using the Website, submitting forms, booking a call, or engaging our services, you agree to be bound by these Terms. If you do not agree, you must not use the Website or our services.",
  "These Terms should be read together with our Privacy Policy.",
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: "About Clophy",
    paragraphs: [
      "Clophy is a sole-trader business operated by Michaelangelo Agbodike, based in Luton, England. We design and implement operations automation systems and related digital services for small businesses, and publish founder content under Built On Signal.",
      "Contact: michael@clophy.com.",
    ],
  },
  {
    heading: "Eligibility and acceptable use",
    paragraphs: [
      "You may use the Website only for lawful purposes and in accordance with these Terms. You agree not to:",
    ],
    bullets: [
      "Use the Website in any way that violates applicable law or regulation.",
      "Attempt to gain unauthorised access to the Website, related systems, or data.",
      "Interfere with or disrupt the integrity or performance of the Website.",
      "Transmit malware, spam, or other harmful material.",
      "Scrape, harvest, or systematically extract content except as permitted by law or with our prior written consent.",
      "Misrepresent your identity or affiliation when contacting us or submitting forms.",
    ],
  },
  {
    heading: "Website content",
    paragraphs: [
      "Content on the Website, including case studies, descriptions of systems, timelines, and Built On Signal materials, is provided for general informational purposes. It does not constitute legal, financial, tax, or professional advice, and should not be relied upon as a guarantee of particular results.",
      "Case studies describe outcomes for specific clients in their particular circumstances. Past results do not guarantee future performance for your business.",
    ],
  },
  {
    heading: "Enquiries, qualification, and bookings",
    paragraphs: [
      "You may contact us via the Website contact form, email, telephone, WhatsApp, or by completing our discovery-call qualification form (hosted by Tally). Submission of a form or booking request does not create a binding obligation on either party to enter into a paid engagement.",
      "Discovery or assessment calls may be offered subject to qualification. We reserve the right to decline, reschedule, or cancel calls at our discretion. Booking tools (including Google Calendar) are provided by third parties and subject to their terms.",
    ],
  },
  {
    heading: "Services and statements of work",
    paragraphs: [
      "Paid services, deliverables, fees, timelines, and warranties (if any) will be set out in a separate proposal, statement of work, invoice, or written agreement between you and Clophy. In the event of conflict between these Terms and a signed service agreement, the service agreement prevails for that engagement.",
      "Unless expressly agreed in writing, Website descriptions of packages, timeframes, or outcomes are illustrative only.",
    ],
  },
  {
    heading: "Third-party services and links",
    paragraphs: [
      "The Website may embed or link to third-party services, including Tally, Google Calendar, YouTube, LinkedIn, WhatsApp, and partner scheduling tools (such as CarePath360). We do not control those services and are not responsible for their content, availability, security, or practices.",
      "Your use of third-party services is at your own risk and subject to those parties’ terms and privacy policies.",
    ],
  },
  {
    heading: "Intellectual property",
    paragraphs: [
      "Unless otherwise stated, the Website and its original content, branding, design, text, graphics, and software are owned by or licensed to Clophy and are protected by intellectual property laws.",
      "You are granted a limited, non-exclusive, non-transferable licence to access and use the Website for personal or internal business information purposes. You may not copy, modify, distribute, sell, or create derivative works from our content without prior written permission, except for fair dealing or other rights that cannot be excluded by law.",
      "Client deliverables and licence terms for custom systems or websites are governed by the applicable service agreement.",
    ],
  },
  {
    heading: "User submissions",
    paragraphs: [
      "If you submit information, feedback, or materials to us through the Website or related channels, you confirm that you have the right to provide them and that they do not infringe any third-party rights or applicable law.",
      "You grant us a non-exclusive right to use submitted information as needed to respond to you and to provide our services. Testimonials or public case studies will only be published with appropriate permission where required.",
    ],
  },
  {
    heading: "Disclaimer of warranties",
    paragraphs: [
      "To the fullest extent permitted by law, the Website and its content are provided on an “as is” and “as available” basis without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, title, or non-infringement.",
      "We do not warrant that the Website will be uninterrupted, error-free, secure, or free of viruses or other harmful components.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "Nothing in these Terms excludes or limits liability for death or personal injury caused by negligence, fraud or fraudulent misrepresentation, or any other liability that cannot be excluded or limited under English law.",
      "Subject to the preceding paragraph, to the fullest extent permitted by law: (a) Clophy shall not be liable for any indirect, incidental, special, consequential, or punitive loss, or for loss of profits, revenue, data, goodwill, or business opportunity, whether arising in contract, tort (including negligence), or otherwise; and (b) Clophy’s aggregate liability arising out of or in connection with your use of the Website shall not exceed one hundred pounds sterling (£100).",
      "Liability in respect of paid services shall be as set out in the applicable service agreement, or if silent, limited to the fees paid for the specific services giving rise to the claim in the twelve (12) months preceding the claim.",
    ],
  },
  {
    heading: "Indemnity",
    paragraphs: [
      "You agree to indemnify and hold harmless Clophy and Michaelangelo Agbodike from and against claims, losses, liabilities, damages, costs, and expenses (including reasonable legal fees) arising out of or related to your misuse of the Website, your breach of these Terms, or your infringement of any third-party rights, except to the extent caused by our wilful misconduct.",
    ],
  },
  {
    heading: "Suspension and termination",
    paragraphs: [
      "We may suspend or restrict access to the Website, or refuse to process enquiries, where we reasonably believe you have breached these Terms or where necessary for security, legal, or operational reasons.",
    ],
  },
  {
    heading: "Governing law and jurisdiction",
    paragraphs: [
      "These Terms and any dispute or claim arising out of or in connection with them or the Website shall be governed by and construed in accordance with the laws of England and Wales.",
      "The courts of England and Wales shall have exclusive jurisdiction to settle any dispute or claim arising out of or in connection with these Terms or the Website, without prejudice to any mandatory consumer protections that may apply if you are contracting as a consumer.",
    ],
  },
  {
    heading: "Changes to these Terms",
    paragraphs: [
      "We may revise these Terms from time to time. The “Effective date” at the top of this page will be updated when changes are published. Continued use of the Website after changes take effect constitutes acceptance of the revised Terms, to the extent permitted by law.",
    ],
  },
  {
    heading: "General",
    paragraphs: [
      "If any provision of these Terms is held to be invalid or unenforceable, the remaining provisions shall continue in full force and effect. Our failure to enforce any right or provision shall not constitute a waiver of such right or provision.",
      "These Terms constitute the entire agreement between you and Clophy regarding use of the Website, and supersede prior understandings relating solely to Website use, without affecting any separate written service agreement.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "Questions about these Terms may be sent to: Michaelangelo Agbodike, Clophy, Luton, England — michael@clophy.com.",
    ],
  },
];
