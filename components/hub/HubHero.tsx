"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Section from "../Section";
import Magnetic from "../Magnetic";
import Roll from "../Roll";
import { dur, ease } from "@/lib/motion";

const words = ["AI", "systems", "that", "can", "be", "checked."];

const rows = [
  { claim: "Malignant recall 97.5%", note: "held-out test set", ok: true },
  { claim: "“Conversions rose 11%”", note: "matches fact sheet", ok: true },
  { claim: "4 of 15 ad variants blocked", note: "plain-code checks", ok: true },
  { claim: "“ROAS of 7.3”", note: "not in fact sheet · rejected", ok: false },
];

function VerifyCard() {
  return (
    <div
      data-theme="navy"
      className="relative w-full rounded-[20px] border border-line bg-bg p-5 text-fg shadow-[0_30px_60px_-30px_rgba(10,31,68,0.5)] sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-muted">
        <span>verify.run()</span>
        <span>every claim needs a source</span>
      </div>
      <ul className="space-y-2.5">
        {rows.map((r, i) => (
          <motion.li
            key={r.claim}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: dur.base, ease, delay: 1.1 + i * 0.28 }}
            className="flex items-center gap-3 rounded-xl border border-line bg-surface px-3.5 py-3"
          >
            <span
              aria-hidden
              className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-sm font-bold ${
                r.ok ? "bg-ok/20 text-ok" : "bg-bad/20 text-bad"
              }`}
            >
              {r.ok ? "✓" : "✕"}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[15px] font-medium">{r.claim}</span>
              <span className="block font-mono text-[11px] text-muted">{r.note}</span>
            </span>
            <span className="sr-only">{r.ok ? "verified" : "rejected"}</span>
          </motion.li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-muted">
        Examples from my own projects. Reporting and ad-pipeline data is synthetic.
      </p>
    </div>
  );
}

export default function HubHero() {
  return (
    <Section id="top" theme="paper" label="Intro" className="overflow-hidden pt-32! sm:pt-36!">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur.base, ease, delay: 0.1 }}
            className="eyebrow"
          >
            Mahd Sadiq · AI undergraduate · Faisalabad
          </motion.p>

          <h1 className="text-[clamp(2.6rem,7vw,5.6rem)] font-bold leading-[1.02] tracking-[-0.035em]">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: dur.base, ease, delay: 0.15 + i * 0.07 }}
                className={`mr-[0.22em] inline-block ${w === "checked." ? "text-accent" : ""}`}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur.base, ease, delay: 0.7 }}
            className="lead mt-6"
          >
            ML services, LLM apps and automation where code calculates the numbers and every output is verified
            before it ships.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur.base, ease, delay: 0.85 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href="#work"
                className="group/roll inline-block rounded-[10px] bg-accent px-6 py-3.5 font-semibold text-accent-fg"
              >
                <Roll>See the work</Roll>
              </a>
            </Magnetic>
            <Link
              href="/automation"
              className="rounded-[10px] border border-line px-6 py-3.5 font-semibold transition hover:border-accent hover:text-accent"
            >
              Running an agency? Automation →
            </Link>
          </motion.div>
        </div>

        <VerifyCard />
      </div>
    </Section>
  );
}
