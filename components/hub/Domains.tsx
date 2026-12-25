"use client";
import Link from "next/link";
import Section from "../Section";
import Reveal from "../Reveal";
import { domains, domainHref, type Domain } from "@/lib/domains";
import { flagshipOf } from "@/lib/projects";

function Card({ d }: { d: Domain }) {
  const flagship = flagshipOf(d.slug);
  const live = d.status === "live";
  const repo = flagship?.links.repo;
  const theme = d.cardTheme ?? d.theme;
  const azure = theme === "azure";
  const dark = theme === "navy" || theme === "ink" || azure;

  const body = (
    <>
      <div>
        <div className="mb-6 flex items-center justify-between font-mono text-xs text-muted">
          <span>{d.index}</span>
          <span
            className={`rounded-full border px-2.5 py-0.5 ${
              live ? "border-accent text-accent" : "border-line"
            }`}
          >
            {live ? "Live" : "In progress"}
          </span>
        </div>
        <h3 className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold leading-tight tracking-[-0.02em]">{d.title}</h3>
        <p className="mt-3 text-[15px] text-muted">{d.pitch}</p>
      </div>

      <div className="mt-8">
        {flagship && (
          <div className="mb-4 border-t border-line pt-4">
            <b className="block text-3xl font-bold tabular-nums tracking-tight">{flagship.proof.value}</b>
            <span className="text-sm text-muted">{flagship.proof.label}</span>
            <span className="mt-1 block text-sm">{flagship.title}</span>
          </div>
        )}
        <span className="font-semibold text-accent">
          {live ? "Open →" : repo ? "Flagship code on GitHub ↗" : "Page coming soon"}
        </span>
      </div>
    </>
  );

  const cls = `group flex h-full min-h-[19rem] flex-col justify-between rounded-[20px] border border-line p-6 transition duration-300 ${
    azure ? "bg-gradient-to-br from-[#2f5cff] to-[#0f35c8]" : dark ? "bg-bg" : "bg-surface"
  } ${live || repo ? "hover:-translate-y-1 hover:border-accent hover:shadow-2xl" : "opacity-80"}`;

  if (live) {
    return (
      <Link href={domainHref(d)} data-theme={theme} data-cursor="Open" className={`${cls} text-fg`}>
        {body}
      </Link>
    );
  }
  if (repo) {
    return (
      <a href={repo} target="_blank" rel="noreferrer" data-theme={theme} data-cursor="Code" className={`${cls} text-fg`}>
        {body}
      </a>
    );
  }
  return (
    <div data-theme={theme} className={`${cls} text-fg`}>
      {body}
    </div>
  );
}

const included = ["Lead follow-up", "Client reporting", "Ad creative", "PDF chatbot", "AI agents", "Voice"];

// The main page, shown above the other areas.
function Featured() {
  return (
    <Link
      href="/ai-automation"
      data-theme="azure"
      data-cursor="Open"
      className="group grid gap-8 rounded-[20px] border border-line bg-gradient-to-br from-[#2f5cff] to-[#0f35c8] p-6 text-fg transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-9 lg:grid-cols-[1.2fr_0.8fr] lg:items-end"
    >
      <div>
        <h3 className="max-w-[18ch] text-[clamp(1.9rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.03em]">
          AI and automation
        </h3>
        <p className="mt-4 max-w-[34rem] text-muted">
          Lead follow-up, client reporting, chatbots, agents and voice, with interactive demos and code.
        </p>
      </div>
      <div className="lg:justify-self-end">
        <ul className="flex flex-wrap gap-2 lg:max-w-[22rem] lg:justify-end">
          {included.map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 text-sm">{t}</li>
          ))}
        </ul>
        <span className="mt-6 inline-block rounded-[10px] bg-accent px-5 py-3 font-semibold text-accent-fg lg:float-right">
          See the work →
        </span>
      </div>
    </Link>
  );
}

export default function Domains() {
  return (
    <Section id="work" theme="paper" label="Work">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Work</p>
          <h2 className="h2 max-w-[20ch]">Pick a lane.</h2>
          <p className="lead mt-5">
            Each area has its own page, its own projects and the same standard: results you can check.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <Featured />
        </Reveal>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {domains.map((d, i) => (
            <Reveal key={d.slug} delay={i * 0.06}>
              <Card d={d} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
