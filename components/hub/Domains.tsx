"use client";
import Link from "next/link";
import Section from "../Section";
import Reveal from "../Reveal";
import { domains, domainHref, type Domain } from "@/lib/domains";
import { flagshipOf } from "@/lib/projects";

const span = (d: Domain) => (d.slug === "ml" || d.slug === "automation" ? "md:col-span-3" : "md:col-span-2");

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

export default function Domains() {
  return (
    <Section id="work" theme="paper" label="Work">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Work</p>
          <h2 className="h2 max-w-[16ch]">Pick a lane.</h2>
          <p className="lead mt-5">
            Each area has its own page, its own projects and the same standard: results you can check.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-6">
          {domains.map((d, i) => (
            <Reveal key={d.slug} delay={i * 0.06} className={span(d)}>
              <Card d={d} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
