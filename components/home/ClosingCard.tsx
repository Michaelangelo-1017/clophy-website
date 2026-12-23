import Link from "next/link";
import { HalftoneMicrophone } from "@/components/shared/Halftone";

export function ClosingCard() {
  return (
    <div className="ctawrap">
      <section className="ctacard">
        <div className="cta-copy">
          <h2>
            Speaking or
            <br />
            collaborating?
          </h2>
          <Link className="pill" href="/contact">
            Get in touch
          </Link>
        </div>
        <HalftoneMicrophone />
        <svg
          className="cl"
          viewBox="0 0 760 540"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <g fill="none" stroke="#141416" strokeWidth="1.2">
            <polyline points="40,86 200,86 404,152" />
            <polyline points="700,76 570,76 500,140" />
            <polyline points="40,392 200,392 426,300" />
          </g>
          <g fill="#fff" stroke="#141416" strokeWidth="1.2">
            <rect x="400" y="148" width="10" height="10" />
            <rect x="495" y="136" width="10" height="10" />
            <rect x="422" y="296" width="10" height="10" />
          </g>
          <text x="40" y="78">
            GUEST SPOTS
          </text>
          <text x="570" y="68">
            COLLABORATIONS
          </text>
          <text x="40" y="384">
            SPEAKING
          </text>
        </svg>
      </section>
    </div>
  );
}
