import type { LegalSection } from "@/components/legal/LegalPage";

export const LEGAL_EFFECTIVE_DATE = "23 December 2026";

export const PRIVACY_INTRO = [
  "This Privacy Policy explains how Michaelangelo Agbodike, trading as Clophy (“Clophy”, “we”, “us”, or “our”), collects, uses, stores, and shares personal data when you visit https://www.clophy.com (the “Website”) or contact us.",
  "We process personal data in accordance with the United Kingdom General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018. For the purposes of those laws, Clophy is the data controller.",
  "If you do not agree with this Privacy Policy, please do not use the Website or submit personal data to us.",
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      "Clophy is a sole-trader business operated by Michaelangelo Agbodike, based in Luton, England. The Website covers his podcast, Built On Signal, his community work and his other projects.",
      "Contact for privacy matters: michael@clophy.com.",
    ],
  },
  {
    heading: "Personal data we collect",
    paragraphs: [
      "Depending on how you interact with us, we may collect and process the following categories of personal data:",
    ],
    bullets: [
      "Identity and contact data: name, email address, and any other details you choose to provide.",
      "Enquiry data: the enquiry type and message you submit through our contact form or by email.",
      "Leaderboard data: the name, email address and game score you submit to join the focus game leaderboard, and the date you joined. Your name and score are shown publicly on the Website. Your email address is not.",
      "Communication content: the substance of messages and follow-up correspondence.",
      "Technical and usage data: IP address, browser type, device information, pages visited, referring URLs, and approximate location derived from IP, as collected by our hosting provider.",
    ],
  },
  {
    heading: "How we collect personal data",
    bullets: [
      "Directly from you when you complete the contact form, join the leaderboard or email us.",
      "Automatically when you browse the Website, including through server logs and similar technologies operated by our processors.",
    ],
  },
  {
    heading: "Purposes and lawful bases",
    paragraphs: [
      "We process personal data only where we have a lawful basis under UK GDPR. The principal purposes and bases are as follows:",
    ],
    bullets: [
      "To respond to enquiries about speaking, podcast guest spots and collaborations: steps taken at your request prior to entering a contract (Article 6(1)(b)), and/or our legitimate interests in replying to people who contact us (Article 6(1)(f)).",
      "To run the focus game leaderboard and send you our newsletter, which joining the leaderboard signs you up to: consent (Article 6(1)(a)). You can unsubscribe, or ask us to remove you from the leaderboard, at any time.",
      "To administer, improve, and secure the Website: legitimate interests (Article 6(1)(f)).",
      "To comply with legal or regulatory obligations: legal obligation (Article 6(1)(c)).",
      "Where we send optional marketing communications, we will do so only with your consent where required (Article 6(1)(a)), or otherwise in accordance with applicable electronic marketing rules. You may withdraw consent at any time.",
    ],
  },
  {
    heading: "Third parties and processors",
    paragraphs: [
      "We use trusted service providers to operate the Website and related workflows. These providers process personal data on our behalf or as independent controllers, depending on the service:",
    ],
    bullets: [
      "Vercel: website hosting and delivery.",
      "n8n: the workflows that receive contact-form and leaderboard submissions from our server.",
      "Google Sheets: storage of leaderboard entries.",
      "YouTube (Google): retrieval and display of public video details on the podcast page. Watching videos on YouTube is subject to Google’s terms and privacy policy.",
      "Email providers: for ordinary communications.",
    ],
    closing:
      "Some pages link to third-party sites such as YouTube, podcast platforms and LinkedIn. Those services are governed by their own privacy notices. We encourage you to review the privacy policies of any third party before submitting information to them.",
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
      "We retain personal data only for as long as necessary for the purposes set out in this Privacy Policy, including to respond to you, resolve disputes, enforce agreements, and meet legal, accounting, or reporting requirements.",
      "Leaderboard entries are kept until you ask us to remove them or the leaderboard is closed.",
      "Enquiry records are typically retained for up to twenty-four (24) months unless a longer period is required for an ongoing collaboration, legal claim, or statutory obligation. Technical logs may be retained for shorter periods in accordance with our hosting provider’s practices.",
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
      "The Website may use strictly necessary cookies and similar technologies required for security, load balancing, and basic functionality. It does not set analytics or advertising cookies. Sites we link to may set their own cookies under their own policies.",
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
      "The Website is not directed at children. We do not knowingly collect personal data from children under sixteen (16). If you believe we have collected such data, please contact us and we will take appropriate steps to delete it.",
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
      "For questions about this Privacy Policy or our data practices, contact: Michaelangelo Agbodike, Clophy, Luton, England, michael@clophy.com.",
    ],
  },
];

export const TERMS_INTRO = [
  "These Terms of Use (“Terms”) govern your access to and use of https://www.clophy.com (the “Website”), operated by Michaelangelo Agbodike, trading as Clophy (“Clophy”, “we”, “us”, or “our”).",
  "By accessing or using the Website, or submitting the contact form, you agree to be bound by these Terms. If you do not agree, you must not use the Website.",
  "These Terms should be read together with our Privacy Policy.",
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: "About Clophy",
    paragraphs: [
      "Clophy is a sole-trader business operated by Michaelangelo Agbodike, based in Luton, England. The Website covers his podcast, Built On Signal, his community work and his other projects.",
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
      "Content on the Website, including podcast episodes and Built On Signal materials, is provided for general informational purposes. It does not constitute legal, financial, tax, or professional advice, and should not be relied upon as a guarantee of particular results.",
      "Views shared by podcast guests are their own.",
    ],
  },
  {
    heading: "Enquiries",
    paragraphs: [
      "You may contact us through the contact form or by email about speaking, podcast guest spots and collaborations. Sending an enquiry does not create a binding obligation on either party. Anything we agree to do together will be set out separately in writing.",
    ],
  },
  {
    heading: "Third-party services and links",
    paragraphs: [
      "The Website may link to third-party services, including YouTube, podcast platforms and LinkedIn. We do not control those services and are not responsible for their content, availability, security, or practices.",
      "Your use of third-party services is at your own risk and subject to those parties’ terms and privacy policies.",
    ],
  },
  {
    heading: "Intellectual property",
    paragraphs: [
      "Unless otherwise stated, the Website and its original content, branding, design, text, graphics, and software are owned by or licensed to Clophy and are protected by intellectual property laws.",
      "You are granted a limited, non-exclusive, non-transferable licence to access and use the Website for personal or internal business information purposes. You may not copy, modify, distribute, sell, or create derivative works from our content without prior written permission, except for fair dealing or other rights that cannot be excluded by law.",
    ],
  },
  {
    heading: "User submissions",
    paragraphs: [
      "If you submit information, feedback, or materials to us through the Website or related channels, you confirm that you have the right to provide them and that they do not infringe any third-party rights or applicable law.",
      "You grant us a non-exclusive right to use submitted information as needed to respond to you.",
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
      "These Terms constitute the entire agreement between you and Clophy regarding use of the Website, and supersede prior understandings relating solely to Website use, without affecting any separate written agreement.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "Questions about these Terms may be sent to: Michaelangelo Agbodike, Clophy, Luton, England, michael@clophy.com.",
    ],
  },
];
