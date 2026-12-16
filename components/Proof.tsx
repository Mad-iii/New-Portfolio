import Section from "./Section";

const defaultPhrases = ["Client reporting", "Lead follow-up", "Creative pipelines", "Verified AI"];

export default function Proof({ phrases = defaultPhrases, bold = "Verified AI" }: { phrases?: string[]; bold?: string }) {
  const group = (k: string) => (
    <div key={k} aria-hidden={k === "b"} className="flex shrink-0 items-center gap-12 pr-12">
      {phrases.map((p) => (
        <span key={p} className="flex items-center gap-12">
          <span className={p === bold ? "font-bold" : ""}>{p}</span>
          <span>·</span>
        </span>
      ))}
    </div>
  );

  return (
    <Section theme="paper" pad={false}>
      <div className="marquee overflow-hidden border-y border-line py-5 text-[clamp(1.6rem,3.4vw,2.6rem)] font-light tracking-[-0.02em]">
        <div className="marquee-track">{group("a")}{group("b")}</div>
      </div>
    </Section>
  );
}