import { Calendar } from "lucide-react";
import { CTAButton } from "@/components/shared/CTAButton";
import { BOOK_LINK } from "@/data/navigation";
import { cn } from "@/lib/utils";

export type BookingEmbedProps = {
  className?: string;
  /** Heading shown above the CTA */
  title?: string;
  /** default: compact card for /contact · full: larger card for /book */
  variant?: "default" | "full";
};

/**
 * Routes visitors to the Free Pipeline Assessment application on /book.
 */
export function BookingEmbed({
  className,
  title = "Apply for Your Free Pipeline Assessment",
  variant = "default",
}: BookingEmbedProps) {
  const isFull = variant === "full";

  return (
    <div
      className={cn(
        "rounded-3xl border p-8 sm:p-10 shadow-card",
        isFull
          ? "border-white/10 bg-white/[0.04] text-white"
          : "border-border bg-white text-ink",
        className,
      )}
    >
      <div
        className={cn(
          "inline-flex h-12 w-12 items-center justify-center rounded-2xl",
          isFull ? "bg-amber text-ink" : "bg-navy text-white",
        )}
      >
        <Calendar className="h-6 w-6" strokeWidth={1.75} aria-hidden />
      </div>

      <h3
        className={cn(
          "mt-6 font-display leading-tight text-balance",
          isFull ? "text-3xl text-white sm:text-4xl" : "text-2xl text-ink sm:text-3xl",
        )}
      >
        {title}
      </h3>

      <p
        className={cn(
          "mt-4 max-w-xl text-base leading-relaxed",
          isFull ? "text-white/70" : "text-muted",
        )}
      >
        Complete the short form to qualify for your Free Pipeline Assessment.
      </p>

      <div className="mt-8">
        <CTAButton
          href={BOOK_LINK.href}
          variant="amber"
          size="lg"
          withArrow
          className="w-full sm:w-auto"
        >
          Apply for Your Free Pipeline Assessment
        </CTAButton>
      </div>
    </div>
  );
}
