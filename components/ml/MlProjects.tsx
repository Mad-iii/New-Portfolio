"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "../Section";
import Reveal from "../Reveal";
import { ease } from "@/lib/motion";
import { projectHref, type Project } from "@/lib/projects";

const cats: Record<string, string[]> = {
  "breast-cancer-triage": ["Classification", "MLOps"],
  "roman-urdu-classifier": ["NLP", "Classification"],
  "market-prediction-system": ["Time series"],
  "mlops-pipeline": ["MLOps", "Classification"],
  "ann-object-detection": ["Vision"],
  "weekly-model-comparison": ["MLOps", "Classification"],
};
const filters = ["All", "Classification", "NLP", "Time series", "Vision", "MLOps"];
const tags = (p: Project) => (p.study?.kicker ?? "").split(" · ").filter(Boolean);

export default function MlProjects({ projects }: { projects: Project[] }) {
  const [f, setF] = useState("All");
  const [open, setOpen] = useState<string | null>(null);
  const shown = projects.filter((p) => f === "All" || cats[p.slug]?.includes(f));

  return (
    <Section id="projects" theme="paper" label="Projects">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Projects</p>
          <h2 className="h2 max-w-[16ch]">What I built, and how it was checked.</h2>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {filters.map((x) => {
            const n = x === "All" ? projects.length : projects.filter((p) => cats[p.slug]?.includes(x)).length;
            return (
              <button
                key={x}
                onClick={() => { setF(x); setOpen(null); }}
                aria-pressed={f === x}
                className={`rounded-full border px-4 py-1.5 text-sm transition ${f === x ? "border-accent bg-accent font-semibold text-accent-fg" : "border-line text-muted hover:border-accent hover:text-accent"}`}
              >
                {x} <span className="font-mono text-xs opacity-70">{n}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.article
                layout
                key={p.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease }}
                className={`group flex flex-col rounded-[20px] border border-line bg-surface p-6 transition-colors hover:border-accent sm:p-7 ${i === 0 && f === "All" ? "md:col-span-2" : ""}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {(cats[p.slug] ?? []).map((c) => (
                      <span key={c} className="rounded-full border border-accent/50 px-2.5 py-0.5 font-mono text-[11px] text-accent">{c}</span>
                    ))}
                  </div>
                  <b className="shrink-0 text-right text-2xl font-bold tabular-nums tracking-tight text-accent">{p.proof.value}</b>
                </div>
                <h3 className="mt-4 text-[clamp(1.4rem,2.2vw,1.9rem)] font-bold leading-tight tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-3 max-w-[42rem] text-[15px] text-muted">{p.summary}</p>
                <p className="mt-3 max-w-[42rem] text-xs text-muted">{p.proof.label}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tags(p).slice(1, 5).map((t) => (
                    <span key={t} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted">{t}</span>
                  ))}
                </div>

                <button
                  onClick={() => setOpen(open === p.slug ? null : p.slug)}
                  aria-expanded={open === p.slug}
                  className="mt-5 self-start font-mono text-xs text-muted transition hover:text-accent"
                >
                  {open === p.slug ? "− Hide how it is checked" : "+ How it is checked"}
                </button>
                <AnimatePresence initial={false}>
                  {open === p.slug && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 border-l-2 border-accent pl-4 text-[15px]">{p.checkedBy}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  {p.study && (
                    <Link href={projectHref(p)} data-cursor="Read" className="rounded-[10px] bg-accent px-4 py-2.5 text-[15px] font-semibold text-accent-fg">
                      Case study →
                    </Link>
                  )}
                  {p.links.repo && (
                    <a href={p.links.repo} target="_blank" rel="noreferrer" className="rounded-[10px] border border-line px-4 py-2.5 text-[15px] font-semibold transition hover:border-accent hover:text-accent">
                      Code ↗
                    </a>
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
