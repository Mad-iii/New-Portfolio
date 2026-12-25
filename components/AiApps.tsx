import Link from "next/link";
import Section from "./Section";
import Reveal from "./Reveal";
import { projectHref, projectsIn, type Project } from "@/lib/projects";

const ghost =
  "rounded-[10px] border border-line px-4 py-2.5 text-[15px] font-semibold transition hover:border-accent hover:text-accent";

function Card({ p }: { p: Project }) {
  const { demo, repo } = p.links;
  return (
    <article className="flex h-full flex-col rounded-[20px] border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent sm:p-7">
      <b className="block text-3xl font-bold tabular-nums tracking-tight text-accent">{p.proof.value}</b>
      <span className="text-sm text-muted">{p.proof.label}</span>
      <h3 className="mt-5 text-[1.45rem] font-bold leading-tight tracking-[-0.02em]">{p.title}</h3>
      <p className="mt-3 text-[16px] text-muted">{p.summary}</p>
      <p className="mt-4 text-[15px]">{p.checkedBy}.</p>
      <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
        {demo && (
          <a
            href={demo} target="_blank" rel="noreferrer" aria-label={`Live demo: ${p.title}`}
            className="rounded-[10px] bg-accent px-4 py-2.5 text-[15px] font-semibold text-accent-fg"
          >
            Live demo ↗
          </a>
        )}
        {p.study && <Link href={projectHref(p)} aria-label={`Case study: ${p.title}`} className={ghost}>Case study →</Link>}
        {repo && (
          <a href={repo} target="_blank" rel="noreferrer" aria-label={`Code: ${p.title}`} className={ghost}>Code ↗</a>
        )}
      </div>
    </article>
  );
}

export default function AiApps() {
  return (
    <Section id="ai" theme="navy" label="AI apps">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">AI apps</p>
          <h2 className="h2 max-w-[18ch]">Chatbots, agents and voice.</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {projectsIn("ai").map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.06} className="h-full">
              <Card p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
