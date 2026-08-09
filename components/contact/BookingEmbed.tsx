import { Calendar } from "lucide-react";
import { CTAButton } from "@/components/shared/CTAButton";
import { CONTACT_DETAILS } from "@/data/navigation";
import { cn } from "@/lib/utils";

export type BookingEmbedProps = {
  className?: string;
  /** Heading shown above the CTA */
  title?: string;
  /** default: compact card for /contact · full: larger card for /book */
  variant?: "default" | "full";
};

/**
 * Google Calendar appointment pages block iframes, so booking opens
 * in a new tab via the shared CONTACT_DETAILS.googleCalendar URL.
 */
export function BookingEmbed({
  className,
  title = "Book a free assessment call",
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
          isFull ? "text-3xl sm:text-4xl text-white" : "text-2xl sm:text-3xl text-ink",
        )}
      >
        {title}
      </h3>

      <p
        className={cn(
          "mt-4 text-base leading-relaxed max-w-xl",
          isFull ? "text-white/70" : "text-muted",
        )}
      >
        Choose a time that works for you. You will be taken to Google Calendar
        to confirm your booking.
      </p>

      <div className="mt-8">
        <CTAButton
          href={CONTACT_DETAILS.googleCalendar}
          external
          variant="amber"
          size="lg"
          withArrow
          className="w-full sm:w-auto"
        >
          Open Google Calendar
        </CTAButton>
      </div>
    </div>
  );
}
