import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site-config";

/** Dashed tag that marks a value still missing from lib/site-config.ts. */
export function Placeholder({ children = "TODO" }: { children?: ReactNode }) {
  return <span className="ph">{children}</span>;
}

/** Dashed tag for copy that is written but not signed off. */
export function DraftTag({ children = "draft" }: { children?: ReactNode }) {
  return siteConfig.showDraftTags ? <Placeholder>{children}</Placeholder> : null;
}
