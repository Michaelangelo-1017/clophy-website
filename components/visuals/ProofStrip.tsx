"use client";

import { PROOF_COMMUNITY, PROOF_PODCAST } from "@/data/visuals";
import { ProofImage } from "@/components/visuals/ProofImage";
import { cn } from "@/lib/utils";

type ProofStripProps = {
  showPodcast?: boolean;
  className?: string;
};

export function ProofStrip({
  showPodcast = true,
  className,
}: ProofStripProps) {
  return (
    <div className={cn("space-y-8", className)}>
      <div>
        <p className="mb-4 text-xs font-semibold uppercase tracking-label text-amber">
          {PROOF_COMMUNITY[0]?.label}
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PROOF_COMMUNITY.map((item) => (
            <ProofImage
              key={item.id}
              src={item.src}
              alt={item.alt}
              label={item.label}
              aspect={item.kind === "logo" ? "square" : "wide"}
            />
          ))}
        </div>
      </div>

      {showPodcast ? (
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-label text-amber">
            The podcast
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PROOF_PODCAST.map((item) => (
              <ProofImage
                key={item.id}
                src={item.src}
                alt={item.alt}
                label={item.label}
                aspect="square"
              />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
