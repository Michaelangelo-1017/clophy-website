import Link from "next/link";
import { Container } from "@/components/shared/Container";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  closing?: string;
};

type LegalPageProps = {
  title: string;
  effectiveDate: string;
  intro: string[];
  sections: LegalSection[];
};

export function LegalPage({
  title,
  effectiveDate,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 hero-gradient opacity-90" aria-hidden="true" />
        <div className="absolute inset-0 noise-overlay" aria-hidden="true" />
        <Container size="narrow" className="relative z-10 pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pt-44">
          <p className="mb-6 text-xs font-semibold uppercase tracking-label text-amber">
            Legal
          </p>
          <h1 className="font-display text-5xl leading-[1.05] text-balance text-white sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 text-sm text-white/60">
            Effective date: {effectiveDate}
          </p>
        </Container>
      </section>

      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <Container size="narrow" className="space-y-10">
          <div className="space-y-4 text-base leading-relaxed text-body sm:text-lg">
            {intro.map((paragraph, i) => (
              <p key={`intro-${i}`}>{paragraph}</p>
            ))}
          </div>

          {sections.map((section, index) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-display text-2xl text-ink sm:text-3xl">
                <span className="mr-2 text-amber">{String(index + 1).padStart(2, "0")}.</span>
                {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph, i) => (
                <p
                  key={`${section.heading}-p-${i}`}
                  className="text-base leading-relaxed text-body sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets ? (
                <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-body sm:text-lg">
                  {section.bullets.map((item, i) => (
                    <li key={`${section.heading}-b-${i}`}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.closing ? (
                <p className="text-base leading-relaxed text-body sm:text-lg">
                  {section.closing}
                </p>
              ) : null}
            </section>
          ))}

          <p className="border-t border-border pt-8 text-sm text-muted">
            Related:{" "}
            <Link href="/privacy" className="text-ink underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            {" · "}
            <Link href="/terms" className="text-ink underline-offset-4 hover:underline">
              Terms of Service
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
