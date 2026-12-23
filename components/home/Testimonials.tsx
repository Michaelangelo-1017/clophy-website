import { GoogleIcon } from "@/components/shared/BrandIcons";
import {
  GOOGLE_REVIEWS_LINK,
  TESTIMONIALS,
  type Testimonial,
} from "@/data/testimonials";
import { siteConfig } from "@/lib/site-config";

function Source({ source }: Pick<Testimonial, "source">) {
  const google = source === "google";
  return (
    <a
      className="quote-source"
      href={google ? GOOGLE_REVIEWS_LINK : siteConfig.linkedin}
      target="_blank"
      rel="noopener"
    >
      {google ? (
        <GoogleIcon width={16} height={16} />
      ) : (
        <span className="in" aria-hidden="true">
          in
        </span>
      )}
      {google ? "Google review" : "LinkedIn"}
      <span className="sr">(opens in a new tab)</span>
    </a>
  );
}

export function Testimonials() {
  return (
    <section className="cell" id="testimonials">
      <h2 className="big">
        What people <span className="hl">say.</span>
      </h2>
      <div className="quotes">
        {TESTIMONIALS.map((item) => (
          <figure className="quote" key={item.id}>
            {item.source === "google" ? (
              <div className="stars" role="img" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
            ) : null}
            <blockquote>
              {item.body.split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </blockquote>
            <figcaption>
              <strong>{item.name}</strong>
              <span>{item.company}</span>
              <Source source={item.source} />
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
