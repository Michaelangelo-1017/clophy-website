import { cn } from "@/lib/utils";

type SectionLabelProps = {
  number: string;
  label: string;
  tone?: "light" | "dark";
  className?: string;
};

export function SectionLabel({
  number,
  label,
  tone = "light",
  className,
}: SectionLabelProps) {
  return (
    <p
      className={cn(
        "text-[11px] font-semibold uppercase tracking-label",
        className,
      )}
    >
      <span className="text-amber">{number}</span>
      <span
        className={cn(
          "mx-2",
          tone === "dark" ? "text-white/25" : "text-navy/25",
        )}
      >
        /
      </span>
      <span className={tone === "dark" ? "text-white/60" : "text-navy/55"}>
        {label}
      </span>
    </p>
  );
}
