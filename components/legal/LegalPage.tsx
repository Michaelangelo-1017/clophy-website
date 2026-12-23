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
      <header className="cell page-head">
        <h1>{title}</h1>
        <p>Effective date: {effectiveDate}</p>
      </header>
      <section className="cell">
        <div className="prose">
          {intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {sections.map(({ heading, paragraphs, bullets, closing }, i) => (
            <section key={heading}>
              <h2>
                {i + 1}. {heading}
              </h2>
              {paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {bullets ? (
                <ul>
                  {bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {closing ? <p>{closing}</p> : null}
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
