import { HalftonePortrait } from "@/components/shared/Halftone";
import { siteConfig } from "@/lib/site-config";

/** Halftone portrait with the gold name label and leader line. */
export function Portrait() {
  return (
    <div className="pw">
      <div className="call" aria-hidden="true">
        {siteConfig.siteName.toUpperCase()}
      </div>
      <HalftonePortrait
        src={siteConfig.portrait}
        crop={siteConfig.portraitCrop}
        label={`Portrait of ${siteConfig.siteName}`}
      />
      <svg className="leader" aria-hidden="true">
        <polyline
          points="0,-2 150,-2 190,40"
          fill="none"
          stroke="#B8801C"
          strokeWidth="1"
        />
        <rect x="186" y="36" width="8" height="8" fill="#fff" stroke="#B8801C" />
      </svg>
    </div>
  );
}
