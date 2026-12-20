"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "../Section";
import Reveal from "../Reveal";
import { ease } from "@/lib/motion";

// All figures are from the Roman Urdu classifier case study (full test set of 1,952 messages unless noted).
type Row = { label: string; v: number; lo?: number; hi?: number; hl?: boolean };
type View = { k: string; tab: string; min: number; max: number; ticks: number[]; zero?: boolean; rows: Row[]; fmt: (n: number) => string; note: string; extra?: React.ReactNode };

const f3 = (n: number) => n.toFixed(3);
const sgn = (n: number) => (n > 0 ? "+" : "") + n.toFixed(3);

const views: View[] = [
  {
    k: "scores", tab: "Scores", min: 0.62, max: 0.7, ticks: [0.62, 0.64, 0.66, 0.68, 0.7], fmt: f3,
    rows: [
      { label: "Original baseline", v: 0.655, lo: 0.635, hi: 0.676 },
      { label: "Char + word n-grams, 3 SVCs", v: 0.663, lo: 0.641, hi: 0.685 },
      { label: "Normalised text, 1 SVC (served)", v: 0.676, lo: 0.655, hi: 0.697, hl: true },
    ],
    note: "Macro F1 with 95% bootstrap intervals. The bands overlap, so the scores alone do not settle which is better.",
  },
  {
    k: "gaps", tab: "Paired gaps", min: -0.01, max: 0.04, ticks: [-0.01, 0, 0.01, 0.02, 0.03, 0.04], zero: true, fmt: sgn,
    rows: [
      { label: "Served vs original baseline", v: 0.02, lo: 0.007, hi: 0.035, hl: true },
      { label: "Served vs previous SVC", v: 0.013, lo: 0.003, hi: 0.024 },
    ],
    note: "Compared on the same test messages with a paired bootstrap. Neither interval touches zero, so the gains are real, but small.",
  },
  {
    k: "llm", tab: "LLM vs baseline", min: 0.6, max: 0.78, ticks: [0.6, 0.64, 0.68, 0.72, 0.76], fmt: f3,
    rows: [
      { label: "Baseline, first 300 messages", v: 0.695, lo: 0.639, hi: 0.75 },
      { label: "Few-shot LLM, first 300", v: 0.715, hl: true },
    ],
    note: "The LLM's 0.715 sits inside the baseline's interval, so the data shows it is far slower, not that it is better. Its predictions were not saved, so there is no paired test.",
    extra: (
      <div className="mt-6 grid grid-cols-2 gap-3">
        {[["Baseline", "about 1 ms"], ["Few-shot LLM", "272 ms"]].map(([l, v]) => (
          <div key={l} className="rounded-[14px] border border-line bg-bg/60 p-4">
            <small className="font-mono text-xs text-muted">{l} · median per message</small>
            <b className="mt-1 block text-2xl tabular-nums tracking-tight">{v}</b>
          </div>
        ))}
      </div>
    ),
  },
];

function Chart({ v }: { v: View }) {
  const x = (n: number) => `${((n - v.min) / (v.max - v.min)) * 100}%`;
  return (
    <div>
      <div className="space-y-5">
        {v.rows.map((r) => (
          <div key={r.label} className="grid items-center gap-3 sm:grid-cols-[13rem_1fr]">
            <div>
              <span className={`block text-[15px] ${r.hl ? "font-semibold" : "text-muted"}`}>{r.label}</span>
              <span className="font-mono text-xs tabular-nums text-muted">
                {v.fmt(r.v)}{r.lo !== undefined && r.hi !== undefined ? ` (${v.fmt(r.lo)} to ${v.fmt(r.hi)})` : ""}
              </span>
            </div>
            <div className="relative h-8">
              <div className="absolute inset-x-0 top-1/2 h-px bg-line" />
              {r.lo !== undefined && r.hi !== undefined && (
                <motion.div
                  className={`absolute top-1/2 h-3 -translate-y-1/2 rounded-full ${r.hl ? "bg-accent/40" : "bg-fg/15"}`}
                  initial={{ left: x(r.v), width: 0 }}
                  animate={{ left: x(r.lo), width: `${((r.hi - r.lo) / (v.max - v.min)) * 100}%` }}
                  transition={{ duration: 0.7, ease }}
                />
              )}
              <motion.div
                className={`absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-surface ${r.hl ? "bg-accent" : "bg-fg"}`}
                initial={{ left: x(v.min) }}
                animate={{ left: x(r.v) }}
                transition={{ duration: 0.7, ease }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 grid sm:grid-cols-[13rem_1fr] sm:gap-3">
        <span />
        <div className="relative h-6 border-t border-line">
          {v.ticks.map((t) => (
            <span
              key={t}
              className={`absolute top-1 -translate-x-1/2 font-mono text-[11px] ${v.zero && t === 0 ? "font-bold text-accent" : "text-muted"}`}
              style={{ left: x(t) }}
            >
              {v.zero && t === 0 ? "0" : v.fmt(t).replace("+", "")}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Intervals() {
  const [i, setI] = useState(0);
  const v = views[i];

  return (
    <Section id="intervals" theme="mist" label="Intervals">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Try it · Roman Urdu classifier</p>
          <h2 className="h2 max-w-[20ch]">Is the gap real, or is it noise?</h2>
          <p className="lead mt-4 max-w-[40rem]">
            A higher score is not enough. Switch the view to see which differences survive an interval, and which do not.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="rounded-[24px] border border-line bg-surface p-6 sm:p-10">
            <div role="tablist" className="mb-8 inline-flex gap-1 rounded-[12px] border border-line p-1">
              {views.map((x, n) => (
                <button
                  key={x.k}
                  role="tab"
                  aria-selected={n === i}
                  onClick={() => setI(n)}
                  className={`rounded-[9px] px-4 py-2 text-sm transition ${n === i ? "bg-accent font-semibold text-accent-fg" : "text-muted hover:text-fg"}`}
                >
                  {x.tab}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={v.k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }}>
                <Chart v={v} />
                {v.extra}
                <p className="mt-8 max-w-[44rem] border-l-2 border-accent pl-4 text-[17px]">{v.note}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
