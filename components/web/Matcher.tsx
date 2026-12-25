"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "../Section";
import Reveal from "../Reveal";
import { ease } from "@/lib/motion";
import type { WebProject } from "@/lib/web";

// Each need points at projects whose description says they do it.
const needs: { k: string; label: string; slugs: string[] }[] = [
  { k: "tickets", label: "Sell tickets online", slugs: ["faisalabadtimes"] },
  { k: "scanner", label: "Scan tickets at the gate", slugs: ["faisalabadtimes"] },
  { k: "admin", label: "An admin portal for staff", slugs: ["faisalabadtimes"] },
  { k: "orders", label: "Take orders", slugs: ["toss8"] },
  { k: "whatsapp", label: "Send orders or enquiries to WhatsApp", slugs: ["toss8", "beacon-of-hope"] },
  { k: "accounts", label: "Customer accounts and reviews", slugs: ["dhanak"] },
  { k: "budget", label: "A tool where customers build to a budget", slugs: ["boxit"] },
  { k: "booking", label: "A booking or enquiry form", slugs: ["beacon-of-hope"] },
  { k: "pages", label: "A clear multi-page business site", slugs: ["truckin-way", "beacon-of-hope", "aghaaz-site"] },
];

export default function Matcher({ projects }: { projects: WebProject[] }) {
  const [on, setOn] = useState<string[]>([]);
  const toggle = (k: string) => setOn((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]));

  const score = new Map<string, string[]>();
  for (const k of on) {
    const n = needs.find((x) => x.k === k)!;
    for (const s of n.slugs) score.set(s, [...(score.get(s) ?? []), n.label]);
  }
  const matches = projects
    .filter((p) => score.has(p.slug))
    .sort((a, b) => score.get(b.slug)!.length - score.get(a.slug)!.length);

  return (
    <Section id="match" theme="mist" label="Match">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Try it · What do you need?</p>
          <h2 className="h2 max-w-[20ch]">Tick what the business needs. See what I have built like it.</h2>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Needs">
              {needs.map((n) => {
                const sel = on.includes(n.k);
                return (
                  <button
                    key={n.k}
                    onClick={() => toggle(n.k)}
                    aria-pressed={sel}
                    className={`rounded-full border px-4 py-2 text-[15px] transition ${sel ? "border-accent bg-accent font-semibold text-accent-fg" : "border-line bg-surface hover:border-accent hover:text-accent"}`}
                  >
                    {sel ? "✓ " : "+ "}{n.label}
                  </button>
                );
              })}
            </div>
            {on.length > 0 && (
              <a href="#matches" className="mr-5 mt-5 inline-block rounded-[10px] bg-accent px-4 py-2.5 text-[15px] font-semibold text-accent-fg lg:hidden">
                See {matches.length} {matches.length === 1 ? "match" : "matches"} ↓
              </a>
            )}
            {on.length > 0 && (
              <button onClick={() => setOn([])} className="mt-5 font-mono text-xs text-muted underline underline-offset-4 hover:text-accent">
                Clear
              </button>
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <div id="matches" className="min-h-[18rem] rounded-[24px] border border-line bg-surface p-6 sm:p-8">
              {matches.length === 0 ? (
                <p className="flex h-full min-h-[14rem] items-center text-muted">Pick one or more needs to see matching projects.</p>
              ) : (
                <>
                  <p className="font-mono text-xs text-muted">
                    {matches.length} {matches.length === 1 ? "project" : "projects"} built with {on.length === 1 ? "this" : "these"}
                  </p>
                  <motion.ul layout className="mt-4 space-y-3">
                    <AnimatePresence mode="popLayout">
                      {matches.map((p) => (
                        <motion.li
                          layout
                          key={p.slug}
                          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.3, ease }}
                          className="rounded-[16px] border border-line bg-bg/50 p-4"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <b className="text-lg tracking-[-0.01em]">{p.title}</b>
                            {p.demo && (
                              <a href={p.demo} target="_blank" rel="noreferrer" className="text-sm text-accent underline underline-offset-4">Live site ↗</a>
                            )}
                          </div>
                          <p className="mt-1 text-sm text-muted">Covers: {score.get(p.slug)!.join(" · ")}</p>
                          <p className="mt-2 font-mono text-[11px] text-muted">{p.stack.join(" · ")}</p>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </motion.ul>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
