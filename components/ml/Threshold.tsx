"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "../Section";
import Reveal from "../Reveal";
import AnimatedNumber from "../AnimatedNumber";
import { ease } from "@/lib/motion";

// Counts are from the breast-cancer case study. Test set: 108 rows (40 malignant). Training set, out-of-fold: 431 rows (160 malignant).
type DataKey = "test" | "cv";
type ThKey = "default" | "tuned";
const sets: Record<DataKey, { label: string; sub: string; pos: number; neg: number; runs: Record<ThKey, { tp: number; fp: number }>; cols: number }> = {
  test: { label: "Held-out test set", sub: "108 rows, 40 malignant", pos: 40, neg: 68, cols: 10, runs: { default: { tp: 39, fp: 0 }, tuned: { tp: 39, fp: 3 } } },
  cv: { label: "Training set, out-of-fold", sub: "431 rows, 160 malignant", pos: 160, neg: 271, cols: 20, runs: { default: { tp: 154, fp: 4 }, tuned: { tp: 157, fp: 18 } } },
};
const ths: Record<ThKey, { label: string; value: string }> = {
  default: { label: "Default cut-off", value: "0.5" },
  tuned: { label: "Tuned cut-off", value: "0.2346" },
};
const verdict: Record<DataKey, Record<ThKey, string>> = {
  test: {
    default: "One malignant case missed, no false alarms. It scores 0.12, far below either cut-off.",
    tuned: "The same 39 of 40 caught, plus 3 false alarms. On this test set the lower cut-off gained nothing.",
  },
  cv: {
    default: "154 of 160 caught, with 4 false alarms.",
    tuned: "157 of 160 caught, but 18 false alarms. Here the lower cut-off did help, at a cost.",
  },
};

function Toggle<T extends string>({ value, options, onChange }: { value: T; options: { k: T; label: string; sub?: string }[]; onChange: (k: T) => void }) {
  return (
    <div className="flex gap-1.5 rounded-[12px] border border-line p-1">
      {options.map((o) => (
        <button
          key={o.k}
          onClick={() => onChange(o.k)}
          aria-pressed={o.k === value}
          className={`flex-1 rounded-[9px] px-3 py-2 text-left text-sm transition ${o.k === value ? "bg-accent font-semibold text-accent-fg" : "text-muted hover:text-fg"}`}
        >
          {o.label}
          {o.sub && <small className="block text-[11px] opacity-75">{o.sub}</small>}
        </button>
      ))}
    </div>
  );
}

export default function Threshold() {
  const [d, setD] = useState<DataKey>("test");
  const [t, setT] = useState<ThKey>("default");
  const s = sets[d];
  const { tp, fp } = s.runs[t];
  const missed = s.pos - tp;

  return (
    <Section id="threshold" theme="paper" label="Threshold">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Try it · Breast cancer triage</p>
          <h2 className="h2 max-w-[20ch]">Move the cut-off. See what it costs.</h2>
          <p className="lead mt-4 max-w-[40rem]">
            A missed malignant case is worse than a false alarm, so the service uses a lower cut-off than the default 0.5.
            Switch the cut-off and the data to see what that actually bought.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="space-y-6">
            <div>
              <p className="mb-2 font-mono text-xs text-muted">Decision cut-off</p>
              <Toggle value={t} onChange={setT} options={(Object.keys(ths) as ThKey[]).map((k) => ({ k, label: ths[k].value, sub: ths[k].label }))} />
            </div>
            <div>
              <p className="mb-2 font-mono text-xs text-muted">Scored on</p>
              <Toggle value={d} onChange={setD} options={(Object.keys(sets) as DataKey[]).map((k) => ({ k, label: sets[k].label, sub: sets[k].sub }))} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { l: "Malignant recall", v: (tp / s.pos) * 100, dec: 1, suf: "%" },
                { l: "Precision", v: (tp / (tp + fp)) * 100, dec: 1, suf: "%" },
                { l: "Missed malignant", v: missed, dec: 0, suf: "" },
                { l: "False alarms", v: fp, dec: 0, suf: "" },
              ].map((m) => (
                <div key={m.l} className="rounded-[16px] border border-line bg-surface p-4">
                  <b className="block text-3xl font-bold tabular-nums tracking-tight text-accent">
                    <AnimatedNumber value={m.v} dec={m.dec} suffix={m.suf} />
                  </b>
                  <span className="text-sm text-muted">{m.l}</span>
                </div>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={`${d}${t}`}
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease }}
                className="min-h-[3.2rem] border-l-2 border-accent pl-4 text-[17px]"
              >
                {verdict[d][t]}
              </motion.p>
            </AnimatePresence>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[24px] border border-line bg-surface p-6 sm:p-8">
              <div className="flex items-center justify-between font-mono text-xs text-muted">
                <span>Every malignant case in the set</span>
                <span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-accent" />caught <i className="ml-3 mr-1 inline-block h-2 w-2 rounded-full border border-bad" />missed</span>
              </div>
              <div
                className="mt-5 grid gap-2"
                style={{ gridTemplateColumns: `repeat(${s.cols}, minmax(0, 1fr))` }}
                aria-label={`${tp} of ${s.pos} malignant cases caught`}
              >
                {Array.from({ length: s.pos }, (_, i) => {
                  const caught = i < tp;
                  return (
                    <motion.i
                      key={`${d}-${i}`}
                      animate={{ scale: caught ? 1 : 1.15, opacity: 1 }}
                      initial={{ opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.35, ease, delay: (i % s.cols) * 0.008 }}
                      className={`aspect-square rounded-full ${caught ? "bg-accent" : "border-2 border-bad bg-transparent"}`}
                    />
                  );
                })}
              </div>

              <div className="mt-8 border-t border-line pt-6">
                <div className="flex justify-between font-mono text-xs text-muted">
                  <span>Benign cases flagged by mistake</span>
                  <span className="tabular-nums text-fg">{fp} of {s.neg}</span>
                </div>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-bg ring-1 ring-line">
                  <motion.div
                    className="h-full rounded-full bg-[#ffb454]"
                    animate={{ width: `${Math.max((fp / s.neg) * 100, fp ? 1.5 : 0)}%` }}
                    transition={{ duration: 0.5, ease }}
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
