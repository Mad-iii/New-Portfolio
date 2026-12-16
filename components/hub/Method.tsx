"use client";
import Section from "../Section";
import Reveal from "../Reveal";

const steps = [
  {
    k: "01",
    title: "Numbers come from code",
    body: "KPIs, week-over-week changes and anomaly flags are calculated in pandas. The model never does arithmetic.",
    seen: "Client reporting automation",
  },
  {
    k: "02",
    title: "Claims are checked",
    body: "Every figure an AI writes is matched against a fact sheet. If one is invented, the output is rejected.",
    seen: "Verified AI summaries",
  },
  {
    k: "03",
    title: "A human approves",
    body: "Nothing is exported until someone signs it off, and each decision lands in a timestamped audit log.",
    seen: "Ad-creative pipeline",
  },
  {
    k: "04",
    title: "Results reproduce",
    body: "Data and models are versioned with DVC, evaluated on a held-out test set and shipped in Docker.",
    seen: "Breast cancer triage service",
  },
];

export default function Method() {
  return (
    <Section id="method" theme="mist" label="Method">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Method</p>
          <h2 className="h2 max-w-[18ch]">Four checks on everything I ship.</h2>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.k} delay={i * 0.07}>
              <div className="h-full rounded-[18px] border border-line bg-surface p-6">
                <span className="font-mono text-sm text-accent">{s.k}</span>
                <h3 className="mt-3 text-xl font-bold leading-snug tracking-[-0.01em]">{s.title}</h3>
                <p className="mt-3 text-[15px] text-muted">{s.body}</p>
                <p className="mt-5 border-t border-line pt-3 font-mono text-xs text-muted">
                  seen in: <span className="text-fg">{s.seen}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
