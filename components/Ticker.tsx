// Endless strip of short facts. Uses the .marquee classes in globals.css (pauses on hover).
export default function Ticker({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee overflow-hidden border-y border-line py-4" aria-label={items.join(", ")}>
      <ul className="marquee-track gap-10 font-mono text-[13px] text-muted" aria-hidden>
        {row.map((t, i) => (
          <li key={i} className="flex shrink-0 items-center gap-10 whitespace-nowrap">
            {t}
            <i className="h-1 w-1 rounded-full bg-accent" />
          </li>
        ))}
      </ul>
    </div>
  );
}
