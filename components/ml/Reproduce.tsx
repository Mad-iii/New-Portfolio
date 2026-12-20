"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "../Section";
import Reveal from "../Reveal";
import { ease } from "@/lib/motion";
import type { Project } from "@/lib/projects";

export default function Reproduce({ projects }: { projects: Project[] }) {
  const list = projects.filter((p) => p.study?.reproduce);
  const [i, setI] = useState(0);
  const [copied, setCopied] = useState(false);
  const p = list[i];

  function copy() {
    navigator.clipboard?.writeText(p.study!.reproduce).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }).catch(() => {});
  }

  return (
    <Section id="reproduce" theme="ink" label="Reproduce">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Reproduce it</p>
          <h2 className="h2 max-w-[18ch]">Every result comes with the commands to rerun it.</h2>
          <p className="lead mt-4 max-w-[40rem]">Pick a project, copy the commands. These are taken from each case study.</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="overflow-hidden rounded-[18px] border border-line bg-[#050a15] text-[#e8eefc]">
            <div className="flex flex-wrap items-center gap-2 border-b border-white/15 px-3 py-2.5">
              <span className="mr-2 hidden gap-1.5 pl-1 sm:flex" aria-hidden>
                <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </span>
              <div role="tablist" className="flex flex-1 flex-wrap gap-1">
                {list.map((x, n) => (
                  <button
                    key={x.slug}
                    role="tab"
                    aria-selected={n === i}
                    onClick={() => setI(n)}
                    className={`rounded-md px-3 py-1.5 font-mono text-xs transition ${n === i ? "bg-white/15 text-white" : "text-[#98a4bd] hover:text-white"}`}
                  >
                    {x.slug}
                  </button>
                ))}
              </div>
              <button onClick={copy} className="rounded-md border border-white/20 px-3 py-1.5 font-mono text-xs transition hover:border-accent hover:text-accent">
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
            <AnimatePresence mode="wait">
              <motion.pre
                key={p.slug}
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease }}
                className="min-h-[13rem] overflow-x-auto p-5 font-mono text-[13px] leading-[1.9]"
              >
                {p.study!.reproduce.split("\n").map((l, n) => (
                  <span key={n} className="block">
                    <span className="select-none text-[#5d6b88]">{String(n + 1).padStart(2, " ")}  </span>
                    {l.includes("#") ? (
                      <>
                        <span>{l.slice(0, l.indexOf("#"))}</span>
                        <span className="text-[#6f7f9f]">{l.slice(l.indexOf("#"))}</span>
                      </>
                    ) : l}
                  </span>
                ))}
              </motion.pre>
            </AnimatePresence>
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
            {p.links.repo && <a href={p.links.repo} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-accent">Code ↗</a>}
            {p.study && <span>Stack: {p.study.stack.join(" · ")}</span>}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
