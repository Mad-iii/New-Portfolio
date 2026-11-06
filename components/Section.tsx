export type Theme = "paper" | "navy" | "mist" | "ink";

export default function Section({
  id, theme, label, pad = true, className = "", children,
}: {
  id?: string; theme: Theme; label?: string; pad?: boolean; className?: string; children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      data-section-theme={theme}
      data-label={label}
      className={`relative text-fg ${pad ? "section-y" : ""} ${className}`}
    >
      {children}
    </section>
  );
}