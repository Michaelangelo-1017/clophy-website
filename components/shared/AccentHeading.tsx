import { cn } from "@/lib/utils";

type AccentHeadingProps = {
  before?: string;
  accent: string;
  after?: string;
  as?: "h1" | "h2";
  underline?: boolean;
  className?: string;
};

/**
 * Large editorial headline with one accent phrase (colour and/or underline).
 */
export function AccentHeading({
  before,
  accent,
  after,
  as = "h2",
  underline = true,
  className,
}: AccentHeadingProps) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        "font-tight font-semibold tracking-tight text-navy leading-[1.05] text-balance",
        className,
      )}
    >
      {before ? <span>{before} </span> : null}
      <span
        className={cn(
          "text-amber",
          underline &&
            "underline decoration-amber decoration-2 underline-offset-[0.18em] sm:decoration-[3px]",
        )}
      >
        {accent}
      </span>
      {after ? <span> {after}</span> : null}
    </Tag>
  );
}
