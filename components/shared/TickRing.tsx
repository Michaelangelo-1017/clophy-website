type TickRingProps = {
  count: number;
  radius: number;
  minor: number;
  major: number;
  minorColor: string;
  majorColor: string;
  className?: string;
};

/** Ring of tick marks, every fifth one longer and gold. */
export function TickRing({
  count,
  radius: R,
  minor,
  major,
  minorColor,
  majorColor,
  className,
}: TickRingProps) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${R * 2} ${R * 2}`}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const isMajor = i % 5 === 0;
        const outer = R - 1;
        const inner = outer - (isMajor ? major : minor);
        const x = (r: number) => (R + Math.sin(angle) * r).toFixed(2);
        const y = (r: number) => (R - Math.cos(angle) * r).toFixed(2);
        return (
          <line
            key={i}
            x1={x(outer)}
            y1={y(outer)}
            x2={x(inner)}
            y2={y(inner)}
            stroke={isMajor ? majorColor : minorColor}
            strokeWidth="1.2"
          />
        );
      })}
    </svg>
  );
}
