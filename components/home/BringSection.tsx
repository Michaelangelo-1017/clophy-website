import { MemoryGame } from "@/components/home/MemoryGame";
import { Swash } from "@/components/shared/Swash";
import { headline } from "@/lib/fonts";

export function BringSection() {
  return (
    <>
      <section className="cell why">
        <h2 className={headline.className}>
          Why this is <Swash>important.</Swash>
        </h2>
        <p>
          My dream is to get you to your dream, and to get to your dream you
          have to stay focused on the signal.
        </p>
      </section>
      <section className="cell play" aria-label="Focus game">
        <MemoryGame />
      </section>
    </>
  );
}
