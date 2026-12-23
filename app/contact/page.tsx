import { ContactForm } from "@/components/contact/ContactForm";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Get in touch with ${siteConfig.siteName} about speaking, podcast guest spots or collaborations.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <header className="cell page-head">
        <h1>
          Speaking or <span className="hl">collaborating?</span>
        </h1>
        <p>
          Want me to speak, come on the podcast, or make something together?
          Tell me about it below.
        </p>
      </header>
      <section className="cell">
        <ContactForm />
      </section>
    </>
  );
}
