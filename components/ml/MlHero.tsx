"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import Section from "../Section";
import Magnetic from "../Magnetic";
import Roll from "../Roll";
import Headline from "../Headline";
import AnimatedNumber from "../AnimatedNumber";
import { dur, ease } from "@/lib/motion";

// Interval from the breast-cancer case study: 39 of 40 caught, 95% CI 87% to 99.6%.
function Interval() {
  const min = 80, max = 100;
  const x = (v: number) => ((v - min) / (max - min)) * 100;
  return (
    <div className="relative h-14">
      <div className="absolute inset-x-0 top-1/2 h-px bg-line" />
      {[80, 85, 90, 95, 100].map((t) => (
        <div key={t} className="absolute top-1/2" style={{ left: `${x(t)}%` }}>
          <span className="absolute -top-1.5 h-3 w-px bg-line" />
          <span className="absolute left-0 top-4 -translate-x-1/2 font-mono text-[11px] text-muted">{t}%</span>
        </div>
      ))}
      <motion.div
        className="absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-accent/30"
        initial={{ left: `${x(97.5)}%`, width: 0 }}
        animate={{ left: `${x(87)}%`, width: `${x(99.6) - x(87)}%` }}
        transition={{ duration: 1.2, ease, delay: 1.6 }}
      />
      <motion.div
        className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-bg bg-accent shadow-[0_0_24px_var(--accent)]"
        initial={{ left: `${x(80)}%` }}
        animate={{ left: `${x(97.5)}%` }}
        transition={{ duration: 1.4, ease, delay: 1.2 }}
      />
    </div>
  );
}

export default function MlHero() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - b.left}px`);
    el.style.setProperty("--my", `${e.clientY - b.top}px`);
  };

  return (
    <Section id="top" theme="ink" label="Intro" pad={false}>
      <div
        ref={ref}
        onPointerMove={move}
        className="relative overflow-hidden"
        style={{ backgroundImage: "radial-gradient(520px circle at var(--mx,70%) var(--my,30%), color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%)" }}
      >
        <div className="aurora [mask-image:linear-gradient(to_bottom,black_55%,transparent)]" aria-hidden />
        <div className="wrap relative grid items-center gap-12 pb-20 pt-32 sm:pt-40 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Link href="/" className="font-mono text-sm text-muted hover:text-accent">← All work</Link>
            <p className="eyebrow mt-6">02 · Hiring and research</p>
            <Headline
              text={"Models you\ncan check,\nnot just trust."}
              accent={["check"]}
              className="text-[clamp(2.6rem,6.2vw,5.2rem)] font-[650] leading-[1.03] tracking-[-0.035em]"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur.base, ease, delay: 1.7 }}
              className="lead mt-6 max-w-[36rem]"
            >
              Every model here has a baseline, a held-out test set and a reproducible pipeline, and is served behind
              an API. Each number comes with its interval and its limits.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur.base, ease, delay: 1.8 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Magnetic>
                <a href="#projects" className="group/roll inline-block rounded-[10px] bg-accent px-6 py-3.5 font-semibold text-accent-fg">
                  <Roll>See the work</Roll>
                </a>
              </Magnetic>
              <a href="#threshold" className="rounded-[10px] border border-line px-6 py-3.5 font-semibold transition hover:border-accent hover:text-accent">
                Try the threshold
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur.hero, ease, delay: 1.3 }}
            className="rounded-[24px] border border-line bg-surface p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,.7)] sm:p-8"
          >
            <div className="flex items-center justify-between font-mono text-xs text-muted">
              <span>Breast cancer triage service</span>
              <span className="rounded-full border border-accent px-2.5 py-0.5 text-accent">held-out test</span>
            </div>
            <b className="mt-6 block text-[clamp(3.4rem,7vw,5.2rem)] font-bold leading-none tabular-nums tracking-[-0.04em] text-accent">
              <AnimatedNumber value={97.5} dec={1} suffix="%" duration={1.4} />
            </b>
            <p className="mt-3 text-sm text-muted">malignant recall on 40 cases (39 caught), 95% interval 87% to 99.6%</p>
            <div className="mt-8 border-t border-line pt-6"><Interval /></div>
            <p className="mt-6 text-sm text-muted">
              The band is wide because the test set holds only 40 malignant cases. <a href="#interval" className="text-accent underline underline-offset-4">Try it with more.</a>
            </p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
