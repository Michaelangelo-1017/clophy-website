"use client";

import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type IconCardProps = {
  icon: LucideIcon;
  title: string;
  line: string;
  className?: string;
  active?: boolean;
  onActivate?: () => void;
  tone?: "dark" | "light";
};

export function IconCard({
  icon: Icon,
  title,
  line,
  className,
  active,
  onActivate,
  tone = "light",
}: IconCardProps) {
  const interactive = Boolean(onActivate);
  const Comp = interactive ? "button" : "div";
  const isDark = tone === "dark";

  return (
    <Comp
      type={interactive ? "button" : undefined}
      onClick={onActivate}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={cn(
        "w-full rounded-2xl border p-5 text-left transition duration-300",
        isDark
          ? active
            ? "border-amber/60 bg-amber/10"
            : "border-white/10 bg-white/[0.04] hover:border-white/25"
          : active
            ? "border-amber bg-amber/10 shadow-card"
            : "border-border bg-white shadow-card hover:border-navy/20",
        interactive &&
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex h-10 w-10 items-center justify-center rounded-xl",
          isDark ? "bg-amber text-ink" : "bg-navy text-white",
        )}
      >
        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
      </span>
      <p
        className={cn(
          "mt-4 text-sm font-semibold",
          isDark ? "text-white" : "text-navy",
        )}
      >
        {title}
      </p>
      <p
        className={cn(
          "mt-1.5 text-sm leading-snug",
          isDark ? "text-white/65" : "text-navy/60",
        )}
      >
        {line}
      </p>
    </Comp>
  );
}

type IconChipProps = {
  icon: LucideIcon;
  title: string;
  line: string;
  className?: string;
  tone?: "dark" | "light";
};

export function IconChip({
  icon: Icon,
  title,
  line,
  className,
  tone = "light",
}: IconChipProps) {
  const isDark = tone === "dark";
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-2xl border px-4 py-3",
        isDark
          ? "border-white/10 bg-white/[0.04]"
          : "border-border bg-white shadow-card",
        className,
      )}
    >
      <span
        className={cn(
          "mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
          isDark ? "bg-amber text-ink" : "bg-navy text-white",
        )}
      >
        <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
      </span>
      <span>
        <span className="block text-xs font-semibold uppercase tracking-label text-amber">
          {title}
        </span>
        <span
          className={cn(
            "mt-1 block text-sm leading-snug",
            isDark ? "text-white/75" : "text-navy/65",
          )}
        >
          {line}
        </span>
      </span>
    </div>
  );
}
