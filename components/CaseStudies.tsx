"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Section from "./Section";
import Reveal from "./Reveal";
import { cases, type CaseStudy } from "@/lib/automation";
import ServiceIcon from "./ServiceIcon";
const gridBg = {
  backgroundImage:
    "linear-gradient(#ffffff1a 1px,transparent 1px),linear-gradient(90deg,#ffffff1a 1px,transparent 1px)",
  backgroundSize: "32px 32px",
};

function Vis({ cs, className = "" }: { cs: CaseStudy; className?: string }) {
  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden p-8 text-white ${className}`}
      style={{ background: "linear-gradient(135deg,#0a1f44,#1f4fff)" }}
    >
      <div aria-hidden className="absolute inset-0" style={gridBg} />
      <ServiceIcon name={cs.icon} className="absolute right-6 top-6 h-16 w-16 text-white/25" />
      <span className="relative opacity-80">{cs.metric?.label}</span>
      <div className="relative text-[clamp(3rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.04em]">{cs.metric?.value}</div>
      <small className="relative opacity-80">{cs.video ? "▶ Watch demo" : cs.tag.split(" · ")[0]}</small>
    </div>
  );
}

function Card({
  cs, i, n, progress, onOpen,
}: { cs: CaseStudy; i: number; n: number; progress: MotionValue<number>; onOpen: () => void }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.04]);

  return (
    <div className="mb-8 md:sticky" style={{ top: 96 + i * 22, zIndex: 20 + i }}>
      <motion.article
        data-cursor="Open"
        role="button"
        tabIndex={0}
        aria-label={`Open case study: ${cs.title}`}
        onClick={onOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(); }
        }}
        style={{ scale }}
        className="grid min-h-[24rem] origin-top cursor-pointer overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_20px_50px_-25px_rgba(10,31,68,0.4)] md:grid-cols-12"
      >
        <div className="flex flex-col gap-4 p-6 sm:p-10 md:col-span-7">
          <p className="eyebrow !mb-0">{cs.tag}</p>
          <h3 className="text-[clamp(1.7rem,3vw,2.6rem)] font-bold leading-[1.05] tracking-tight">{cs.title}</h3>
          <p className="max-w-[30rem] flex-1 text-muted">{cs.summary}</p>
          <span>
            <span className="inline-block rounded-[10px] border border-line px-4 py-2 text-sm font-semibold">Read case study</span>
          </span>
        </div>
        <Vis cs={cs} className="min-h-[14rem] md:col-span-5" />
      </motion.article>
    </div>
  );
}

export default function CaseStudies() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [open, setOpen] = useState<CaseStudy | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <Section id="cases" theme="mist" label="Case studies">
      <div className="wrap">
        <Reveal className="mb-12">
          <p className="eyebrow">Case studies</p>
          <h2 className="h2">Problem, build, result.</h2>
        </Reveal>

        <div ref={ref} className="relative">
          {cases.map((cs, i) => (
            <Card key={cs.id} cs={cs} i={i} n={cases.length} progress={scrollYProgress} onOpen={() => setOpen(cs)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[var(--z-modal)] flex items-end justify-center sm:items-center sm:p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <button aria-label="Close case study" onClick={() => setOpen(null)} className="absolute inset-0 bg-black/65 backdrop-blur-sm" />
            <motion.div
              role="dialog" aria-modal="true" aria-label={open.title}
              initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[88svh] overscroll-contain w-full max-w-2xl overflow-y-auto rounded-t-[18px] border border-line bg-bg p-6 text-fg sm:rounded-[18px] sm:p-8"
            >
              <button
                onClick={() => setOpen(null)}
                className="float-right rounded-[10px] border border-line px-3 py-1.5 text-sm font-semibold"
              >
                Close
              </button>
              <p className="eyebrow">{open.tag}</p>
              <h3 className="mb-4 text-[2rem] font-bold leading-tight tracking-tight">{open.title}</h3>

              <h4 className="mb-1 mt-6 font-bold text-accent">The problem</h4>
              <p className="text-muted">{open.problem}</p>

              <h4 className="mb-1 mt-6 font-bold text-accent">What I built</h4>
              <ul className="list-disc space-y-1 pl-5 text-muted">{open.built.map((b) => <li key={b}>{b}</li>)}</ul>

              <h4 className="mb-1 mt-6 font-bold text-accent">The result</h4>
              <ul className="list-disc space-y-1 pl-5">{open.result.map((r) => <li key={r}>{r}</li>)}</ul>
                            {(open.demo || open.repo) && (
                <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
                  {open.demo && (
                    <a href={open.demo} target="_blank" rel="noreferrer" className="rounded-[10px] border border-line px-4 py-2">Live demo ↗</a>
                  )}
                  {open.repo && (
                    <a href={open.repo} target="_blank" rel="noreferrer" className="rounded-[10px] border border-line px-4 py-2">Code ↗</a>
                  )}
                </div>
              )}

              <a
                href="#contact"
                onClick={() => setOpen(null)}
                className="mt-6 inline-block rounded-[10px] bg-accent px-6 py-3 font-semibold text-accent-fg"
              >
                Want this for your clients?
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}