import { MemoryGame } from "@/components/home/MemoryGame";

const COLUMNS = [
  {
    title: "The podcast",
    text: "Honest conversations with founders, coaches and builders on staying focused.",
  },
  {
    title: "The community",
    text: "Entrepreneurs holding each other to a higher standard.",
  },
  {
    title: "The product",
    text: "A focus operating system for self-taught learners. Coming soon.",
  },
];

export function BringSection() {
  return (
    <section className="cell">
      <MemoryGame />
      <div className="three">
        {COLUMNS.map(({ title, text }) => (
          <div key={title}>
            <b>{title}</b>
            <span>{text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
