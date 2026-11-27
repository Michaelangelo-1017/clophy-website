"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { MINI_PIPELINE_NODES } from "@/data/visuals";
import { cn } from "@/lib/utils";

export function MiniPipeline({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % MINI_PIPELINE_NODES.length);
    }, 1600);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2",
        className,
      )}
      aria-hidden
    >
      {MINI_PIPELINE_NODES.map((node, index) => (
        <div key={node.id} className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-label transition",
              index === active
                ? "bg-amber text-ink shadow-[0_0_14px_rgba(232,168,56,0.55)]"
                : "bg-white/5 text-white/55",
            )}
          >
            {node.label}
          </span>
          {index < MINI_PIPELINE_NODES.length - 1 ? (
            <span className="h-px w-4 bg-amber/40" />
          ) : null}
        </div>
      ))}
    </div>
  );
}
