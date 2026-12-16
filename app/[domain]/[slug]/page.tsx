import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/study/Shell";
import StudyTable from "@/components/study/StudyTable";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { domains } from "@/lib/domains";
import { projects, projectHref, projectsIn } from "@/lib/projects";
import type { NavItem } from "@/components/Nav";


const studies = () => projects.filter((p) => p.study);

export function generateStaticParams() {
  return studies().map((p) => ({ domain: p.domain, slug: p.slug }));
}

const find = (domain: string, slug: string) => studies().find((p) => p.domain === domain && p.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ domain: string; slug: string }> }): Promise<Metadata> {
  const { domain, slug } = await params;
  const p = find(domain, slug);
  if (!p) return {};
  return {
    title: `${p.title} | Mahd Sadiq`,
    description: p.summary,
    openGraph: { title: `${p.title} | Mahd Sadiq`, description: p.summary, type: "article" },
  };
}

export default async function CaseStudy({ params }: { params: Promise<{ domain: string; slug: string }> }) {
  const { domain, slug } = await params;
  const p = find(domain, slug);
  const d = domains.find((x) => x.slug === domain);
  if (!p || !p.study || !d) notFound();
  const s = p.study;

  const siblings = projectsIn(d.slug).filter((x) => x.study);
  const next = siblings[(siblings.findIndex((x) => x.slug === p.slug) + 1) % siblings.length];

  const items: NavItem[] = [
    { id: "home", label: "Home", icon: "home", href: "/" },
    { id: "back", label: d.title, icon: "back", href: `/${d.slug}` },
    { id: "problem", label: "Problem and data", icon: "cases" },
    { id: "approach", label: "Approach", icon: "process" },
    { id: "results", label: "Results", icon: "services" },
    { id: "limits", label: "Limits", icon: "about" },
  ];

  return (
    <Shell items={items}>
      <Section id="top" theme={d.theme} label="Intro" className="pt-32! sm:pt-40!">
        <div className="wrap grid items-end gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal>
            <Link href={`/${d.slug}`} className="font-mono text-sm text-muted hover:text-accent">← {d.title}</Link>
            <p className="eyebrow mt-6">{s.kicker}</p>
            <h1 className="text-[clamp(2.2rem,5.6vw,4.6rem)] font-bold leading-[1.04] tracking-[-0.03em]">{p.title}</h1>
            <p className="lead mt-6">{p.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {p.links.repo && (
                <a href={p.links.repo} target="_blank" rel="noreferrer"
                   className="rounded-[10px] bg-accent px-5 py-3 font-semibold text-accent-fg">Code on GitHub ↗</a>
              )}
              {p.links.demo && (
                <a href={p.links.demo} target="_blank" rel="noreferrer"
                   className="rounded-[10px] border border-line px-5 py-3 font-semibold">Live demo ↗</a>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[20px] border border-line bg-surface p-6">
              <b className="block text-5xl font-bold tabular-nums tracking-tight text-accent">{p.proof.value}</b>
              <span className="mt-2 block text-[15px] text-muted">{p.proof.label}</span>
              <p className="mt-4 border-t border-line pt-3 font-mono text-xs text-muted">
                checked by: <span className="text-fg">{p.checkedBy}</span>
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="problem" theme="paper" label="Problem">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">The problem</p>
            <p className="max-w-[34rem] text-[clamp(1.3rem,2.2vw,1.7rem)] font-semibold leading-snug tracking-[-0.01em]">{s.problem}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow">Data</p>
            <ul className="space-y-3">
              {s.data.map((t) => (
                <li key={t} className="flex gap-3 text-[16px] text-muted">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section id="approach" theme="mist" label="Approach">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Approach</p>
            <h2 className="h2 max-w-[18ch]">How it works.</h2>
          </Reveal>
          <ol className="mt-10 grid gap-3 md:grid-cols-2">
            {s.approach.map((t, i) => (
              <Reveal key={t} delay={(i % 2) * 0.06}>
                <li className="flex h-full gap-4 rounded-[16px] border border-line bg-surface p-5">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[16px]">{t}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="results" theme="navy" label="Results">
        <div className="wrap max-w-[56rem]">
          <Reveal>
            <p className="eyebrow">Results</p>
            <h2 className="h2">What the numbers say.</h2>
            {s.table && <StudyTable {...s.table} />}
            <ul className="space-y-3">
              {s.findings.map((t) => (
                <li key={t} className="flex gap-3 text-[17px]">
                  <span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section id="limits" theme="paper" label="Limits">
        <div className="wrap max-w-[56rem]">
          <Reveal>
            <p className="eyebrow">Limits and gaps</p>
            <h2 className="h2 max-w-[18ch]">What these results do not show.</h2>
            <ul className="mt-8 space-y-3">
              {s.limits.map((t) => (
                <li key={t} className="flex gap-3 rounded-[14px] border border-line bg-surface px-5 py-4 text-[16px]">
                  <span aria-hidden className="font-mono text-accent">!</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section id="reproduce" theme="ink" label="Run it">
        <div className="wrap max-w-[56rem]">
          <Reveal>
            <p className="eyebrow">Run it</p>
            <h2 className="h2">Reproduce it.</h2>
            <pre className="mt-8 overflow-x-auto rounded-[16px] border border-line bg-surface p-5 font-mono text-[13px] leading-relaxed">
              <code>{s.reproduce}</code>
            </pre>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.stack.map((t) => (
                <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-sm">{t}</li>
              ))}
            </ul>
            {next && next.slug !== p.slug && (
              <Link
                href={projectHref(next)}
                data-cursor="Next"
                className="mt-10 block rounded-[16px] border border-line p-5 transition hover:border-accent"
              >
                <span className="font-mono text-xs text-muted">next in {d.title.toLowerCase()}</span>
                <b className="mt-1 block text-xl">{next.title} →</b>
              </Link>
            )}
          </Reveal>
        </div>
      </Section>
    </Shell>
  );
}
