"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Section from "../Section";
import Reveal from "../Reveal";
import AnimatedNumber from "../AnimatedNumber";
import { ease } from "@/lib/motion";

// Wilson 95% interval for k successes in n trials.
function wilson(k: number, n: number) {
  const z = 1.96, p = k / n, z2 = z * z;
  const denom = 1 + z2 / n;
  const centre = (p + z2 / (2 * n)) / denom;
  const half = (z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / denom;
  return [centre - half, centre + half] as const;
}

export default function IntervalCalc() {
  const [n, setN] = useState(40);
  const k = Math.round(n * 0.975); // keep the 97.5% recall of the real test set (39 of 40)
  const [lo, hi] = wilson(k, n);
  const min = 80, max = 100;
  const x = (v: number) => `${((v * 100 - min) / (max - min)) * 100}%`;

  return (
    <Section id="interval" theme="ink" label="Interval">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow">Try it · Why intervals matter</p>
          <h2 className="h2">The same recall means less on a small test set.</h2>
          <p className="lead mt-5">
            The real test set holds 40 malignant cases, so one more miss would move recall by 2.5 points.
            Keep the recall at 97.5% and give the test set more cases.
          </p>
          <label className="mt-8 block">
            <span className="flex justify-between font-semibold">
              Malignant cases in the test set
              <output className="tabular-nums text-accent">{n}</output>
            </span>
            <input
              type="range" min={40} max={1000} step={40} value={n}
              onChange={(e) => setN(+e.target.value)}
              className="mt-1 h-7 w-full accent-accent"
              aria-label="Malignant cases in the test set"
            />
            <span className="flex justify-between font-mono text-xs text-muted"><span>40 (real)</span><span>1,000</span></span>
          </label>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[24px] border border-line bg-surface p-6 sm:p-8">
            <p className="font-mono text-xs text-muted">{k} of {n} caught · 95% Wilson interval</p>
            <b className="mt-3 block text-[clamp(2.4rem,5vw,3.6rem)] font-bold leading-none tabular-nums tracking-[-0.03em] text-accent">
              <AnimatedNumber value={lo * 100} dec={1} suffix="%" /> <span className="text-muted">to</span> <AnimatedNumber value={hi * 100} dec={1} suffix="%" />
            </b>
            <p className="mt-3 text-sm text-muted">
              Interval width: <span className="tabular-nums text-fg"><AnimatedNumber value={(hi - lo) * 100} dec={1} /> points</span>
              {n === 40 && " · this matches the 87% to 99.6% in the case study"}
            </p>
            <div className="relative mt-10 h-12">
              <div className="absolute inset-x-0 top-1/2 h-px bg-line" />
              {[80, 85, 90, 95, 100].map((t) => (
                <div key={t} className="absolute top-1/2" style={{ left: `${((t - min) / (max - min)) * 100}%` }}>
                  <span className="absolute -top-1.5 h-3 w-px bg-line" />
                  <span className="absolute left-0 top-4 -translate-x-1/2 font-mono text-[11px] text-muted">{t}%</span>
                </div>
              ))}
              <motion.div
                className="absolute top-1/2 h-3 -translate-y-1/2 rounded-full bg-accent/35"
                animate={{ left: x(lo), width: `${((hi - lo) * 100 / (max - min)) * 100}%` }}
                transition={{ duration: 0.4, ease }}
              />
              <div
                className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-surface bg-accent"
                style={{ left: x(0.975) }}
              />
            </div>
            <p className="mt-8 text-xs text-muted">Illustration: the recall rate is held at 97.5% while the number of cases changes. It is not a result.</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
