"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "../Section";
import Reveal from "../Reveal";
import { ease } from "@/lib/motion";
import type { WebProject } from "@/lib/web";

export default function WebProjects({ projects }: { projects: WebProject[] }) {
  const [tech, setTech] = useState<string | null>(null);
  const techs = useMemo(() => {
    const c = new Map<string, number>();
    projects.forEach((p) => p.stack.forEach((t) => c.set(t, (c.get(t) ?? 0) + 1)));
    return [...c.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 8);
  }, [projects]);
  const shown = projects.filter((p) => !tech || p.stack.includes(tech));

  return (
    <Section id="projects" theme="paper" label="Projects">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Projects</p>
          <h2 className="h2 max-w-[16ch]">What I built, and what is in it.</h2>
          <p className="lead mt-4 max-w-[40rem]">
            Pick a technology to see the projects built with it. Usage figures are not shown unless the owner has shared them.
          </p>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by technology">
          <button
            onClick={() => setTech(null)}
            aria-pressed={tech === null}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${tech === null ? "border-accent bg-accent font-semibold text-accent-fg" : "border-line text-muted hover:border-accent hover:text-accent"}`}
          >
            All <span className="font-mono text-xs opacity-70">{projects.length}</span>
          </button>
          {techs.map(([t, n]) => (
            <button
              key={t}
              onClick={() => setTech(tech === t ? null : t)}
              aria-pressed={tech === t}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${tech === t ? "border-accent bg-accent font-semibold text-accent-fg" : "border-line text-muted hover:border-accent hover:text-accent"}`}
            >
              {t} <span className="font-mono text-xs opacity-70">{n}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.article
                layout
                key={p.slug}
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease }}
                className={`flex flex-col rounded-[20px] border border-line bg-surface p-6 transition-colors hover:border-accent sm:p-7 ${i === 0 && !tech ? "md:col-span-2" : ""}`}
              >
                <p className="font-mono text-xs text-muted">{p.kind}</p>
                <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
                  <h3 className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-bold leading-tight tracking-[-0.02em]">{p.title}</h3>
                  <b className="text-xl font-bold tracking-tight text-accent">{p.fact.value}</b>
                </div>
                <p className="mt-3 max-w-[42rem] text-[15px] text-muted">{p.summary}</p>
                <p className="mt-2 max-w-[42rem] text-xs text-muted">{p.fact.label}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTech(tech === t ? null : t)}
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] transition ${tech === t ? "border-accent text-accent" : "border-line text-muted hover:border-accent hover:text-accent"}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" data-cursor="Open" className="rounded-[10px] bg-accent px-4 py-2.5 text-[15px] font-semibold text-accent-fg">Live site ↗</a>
                  )}
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noreferrer" className="rounded-[10px] border border-line px-4 py-2.5 text-[15px] font-semibold transition hover:border-accent hover:text-accent">Code ↗</a>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </Section>
  );
}
