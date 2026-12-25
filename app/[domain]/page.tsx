import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/study/Shell";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { domains } from "@/lib/domains";
import { projectHref, projectsIn } from "@/lib/projects";
import type { NavItem } from "@/components/Nav";


// Bespoke pages (like /automation) live in their own folders and take priority over this template.
const templated = () => domains.filter((d) => d.status === "live" && d.slug !== "automation" && d.slug !== "web" && d.slug !== "ml");

export function generateStaticParams() {
  return templated().map((d) => ({ domain: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ domain: string }> }): Promise<Metadata> {
  const { domain } = await params;
  const d = templated().find((x) => x.slug === domain);
  if (!d) return {};
  return {
    title: `${d.title} | Mahd Sadiq`,
    description: d.pitch,
    openGraph: { title: `${d.title} | Mahd Sadiq`, description: d.pitch, type: "website" },
  };
}

const items: NavItem[] = [
  { id: "home", label: "Home", icon: "home", href: "/" },
  { id: "projects", label: "Projects", icon: "demos" },
  { id: "standard", label: "How these are written", icon: "process" },
];

export default async function DomainPage({ params }: { params: Promise<{ domain: string }> }) {
  const { domain } = await params;
  const d = templated().find((x) => x.slug === domain);
  if (!d) notFound();
  const list = projectsIn(d.slug);

  return (
    <Shell items={items}>
      <Section id="top" theme={d.theme} label="Intro" className="pt-32! sm:pt-40!">
        <div className="wrap">
          <Reveal>
            <Link href="/" className="font-mono text-sm text-muted hover:text-accent">← All work</Link>
            <p className="eyebrow mt-6">{d.index} · {d.audience}</p>
            <h1 className="text-[clamp(2.6rem,7vw,5.6rem)] font-bold leading-[1.02] tracking-[-0.035em]">{d.title}</h1>
            <p className="lead mt-6">{d.pitch}</p>
          </Reveal>
        </div>
      </Section>

      <Section id="projects" theme="paper" label="Projects">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Projects</p>
            <h2 className="h2 max-w-[16ch]">What I built, and how it was checked.</h2>
          </Reveal>
          <div className="mt-12 space-y-5">
            {list.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <article className="grid gap-6 rounded-[20px] border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_auto]">
                  <div>
                    <h3 className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-tight tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-3 max-w-[40rem] text-muted">{p.summary}</p>
                    <p className="mt-4 font-mono text-xs text-muted">
                      checked by: <span className="text-fg">{p.checkedBy}</span>
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {p.study && (
                        <Link
                          href={projectHref(p)}
                          data-cursor="Read"
                          className="rounded-[10px] bg-accent px-5 py-3 font-semibold text-accent-fg"
                        >
                          Read the case study →
                        </Link>
                      )}
                      {p.links.demo && (
                        <a
                          href={p.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-[10px] border border-line px-5 py-3 font-semibold transition hover:border-accent hover:text-accent"
                        >
                          Live demo ↗
                        </a>
                      )}
                      {p.links.repo && (
                        <a
                          href={p.links.repo}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-[10px] border border-line px-5 py-3 font-semibold transition hover:border-accent hover:text-accent"
                        >
                          Code ↗
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="lg:w-56 lg:border-l lg:border-line lg:pl-6">
                    <b className="block text-4xl font-bold tabular-nums tracking-tight text-accent">{p.proof.value}</b>
                    <span className="text-sm text-muted">{p.proof.label}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section id="standard" theme="mist" label="Standard">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">How these are written</p>
            <h2 className="h2 max-w-[18ch]">Numbers first, limits included.</h2>
            <ul className="mt-8 grid max-w-[52rem] gap-3 text-[17px] sm:grid-cols-3">
              {[
                ["Real numbers", "Every figure is read from the project's own repo or results files."],
                ["A fair comparison", "Approaches are scored on the same data, with cost or latency beside accuracy."],
                ["Limits stated", "Each case study ends with what the results do not show."],
              ].map(([t, b]) => (
                <li key={t} className="rounded-[16px] border border-line bg-surface p-5">
                  <b className="block">{t}</b>
                  <span className="mt-2 block text-[15px] text-muted">{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>
    </Shell>
  );
}
