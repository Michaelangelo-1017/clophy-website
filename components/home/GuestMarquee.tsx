import { Placeholder } from "@/components/shared/Placeholder";
import { guests, isTodo } from "@/lib/site-config";

export function GuestMarquee() {
  const names = guests.map((guest, i) =>
    isTodo(guest) ? `GUEST ${String(i + 1).padStart(2, "0")}` : guest,
  );
  const missing = guests.filter(isTodo).length;
  // Four copies so the strip never runs out on wide screens.
  const copies = [0, 1, 2, 3];

  return (
    <div className="marqwrap">
      <div className="marq">
        <small>
          Guests on the podcast{" "}
          {missing > 0 ? <Placeholder>TODO: guest names</Placeholder> : null}
        </small>
        <div className="track">
          {copies.map((copy) =>
            names.map((name, i) => (
              <span key={`${copy}-${i}`} aria-hidden={copy > 0 || undefined}>
                {name}
              </span>
            )),
          )}
        </div>
      </div>
    </div>
  );
}
