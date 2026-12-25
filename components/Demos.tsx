"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  AnimatePresence, motion, useInView, useMotionValue, useScroll, useTransform,
} from "framer-motion";
import Section from "./Section";
import Reveal from "./Reveal";
import NextStep from "./NextStep";
import { ease } from "@/lib/motion";
import { useMedia } from "@/lib/useMedia";
import { ROOMY, useSteps } from "@/lib/useSteps";
import { chat, links, stages } from "@/lib/automation";

const tone = (l: string) =>
  l.startsWith("✓") ? "text-[#4ade9a]" : l.startsWith("✗") || l.startsWith("⚑") ? "text-[#ffb454]" : "text-[#e8eefc]";

function Pipeline() {
  const { ref, active, go, bar } = useSteps(stages.length);
  const stage = stages[active];

  return (
    <div ref={ref} className="relative roomy:h-[var(--steps-h)]" style={{ "--steps-h": `${stages.length * 80 + 60}vh` } as CSSProperties}>
      <div className="flex items-center py-20 roomy:sticky roomy:top-0 roomy:h-[100svh] roomy:overflow-hidden roomy:pb-0 roomy:pt-12">
        <div className="wrap grid w-full items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Demo · Client reporting</p>
            <h2 className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-[1.05] tracking-[-0.03em]">
              From raw ad data to a report you can trust.
            </h2>

            <div className="my-5 flex gap-1.5">
              {stages.map((s, i) => (
                <button
                  key={s.k}
                  onClick={() => go(i)}
                  className={`h-9 flex-1 rounded-lg border text-xs ${
                    i === active ? "border-accent bg-accent font-semibold text-accent-fg" : "border-line text-muted"
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </div>

            <p className="font-mono text-[13px] text-accent">Step {active + 1} of {stages.length} · {stage.title}</p>
            <AnimatePresence mode="wait">
              <motion.p
                key={active}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease }}
                className="mb-3 mt-2 min-h-[7rem] text-muted"
              >
                {stage.body}
              </motion.p>
            </AnimatePresence>
            <div className="flex gap-6 text-sm">
              <a href={links.reportDemo} target="_blank" rel="noreferrer" className="underline underline-offset-4">Live demo ↗</a>
              <a href={links.reportRepo} target="_blank" rel="noreferrer" className="underline underline-offset-4">Code ↗</a>
            </div>
            <NextStep active={active} count={stages.length} go={go} />
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[14px] border border-line bg-[#050a15] text-[#e8eefc]">
              <div className="flex items-center gap-1.5 border-b border-white/15 px-4 py-3 text-xs text-[#98a4bd]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 font-mono">pipeline · synthetic data</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.ul
                  key={active}
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease }}
                  className="min-h-[15rem] space-y-1 p-5 font-mono text-[12px] leading-[1.95] sm:text-[13px]"
                >
                  {stage.lines.map((l, i) => (
                    <motion.li
                      key={l}
                      initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.12, duration: 0.3 }}
                      className={`whitespace-pre-wrap ${tone(l)}`}
                    >
                      {l}
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>
              <div className="h-[3px] bg-white/15">
                <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-accent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LeadChat() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-25% 0px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || n > chat.length) return;
    const t = setTimeout(() => setN(n + 1), n === 0 ? 400 : 1300);
    return () => clearTimeout(t);
  }, [inView, n]);

  function replay() {
    setN(0);
    // On a phone the chat sits below the button, so bring it into view.
    const el = ref.current;
    if (el && el.getBoundingClientRect().bottom > window.innerHeight) el.scrollIntoView({ block: "center" });
  }

  return (
    <div id="lead" className="wrap section-y grid items-center gap-14 lg:grid-cols-2">
      <Reveal>
        <p className="eyebrow">Demo · Lead follow-up</p>
        <h2 className="h2">Reply in seconds. Qualify automatically.</h2>
        <p className="lead mt-5">
          Each lead gets an instant reply, a short qualifying conversation and a score. Hot leads reach the team immediately.
        </p>
        <ul className="my-6 flex flex-wrap gap-2">
          {["Instant reply", "AI scoring", "CRM logging", "Hot-lead alerts"].map((t) => (
            <li key={t} className="rounded-lg border border-line px-3.5 py-1 text-sm text-muted">{t}</li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <button onClick={replay} className="rounded-[10px] border border-line px-4 py-2 text-sm font-semibold">
            Replay conversation
          </button>
          <a href={links.leadDemo} target="_blank" rel="noreferrer" className="rounded-[10px] border border-line px-4 py-2 text-sm font-semibold">
            Try the live demo ↗
          </a>
        </div>
      </Reveal>

      <div ref={ref} className="flex justify-center">
        <div className="w-full max-w-[22rem] overflow-hidden rounded-[2.4rem] border-[9px] border-[#1a2543] bg-surface">
          <div className="border-b border-line px-5 py-4 font-semibold">
            Bright Smile Dental
            <small className="block font-normal text-ok">● replies instantly</small>
          </div>
          <div className="flex min-h-[25rem] flex-col gap-2 p-4">
            {chat.slice(0, n).map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease }}
                className={`max-w-[85%] rounded-[14px] px-3.5 py-2.5 text-sm ${
                  m.from === "lead" ? "self-end bg-accent text-accent-fg" : "bg-line"
                }`}
              >
                {m.text}
              </motion.div>
            ))}
            {n > chat.length && (
              <motion.div
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                className="mt-2 rounded-xl border border-ok p-3 font-mono text-xs"
              >
                <span className="text-ok">✓ lead logged to CRM</span><br />
                score: 86 · tier: HOT<br />
                alert sent to clinic
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const shots = [
  { label: "Live dashboard", sub: "KPIs, trends, anomalies", bars: [40, 55, 48, 70, 62, 85, 90] },
  { label: "Branded PDF", sub: "Your logo, your colours", bars: [90, 30, 30, 30, 60, 30, 30] },
  { label: "Email digest", sub: "Sent every Monday", bars: [30, 50, 80, 50, 30, 50, 80] },
  { label: "Anomaly flags", sub: "Spend and CTR anomalies caught early", bars: [30, 35, 32, 95, 40, 33, 30] },
  { label: "Verified summary", sub: "Plain English, checked", bars: [60, 60, 60, 60, 60, 60, 60] },
];

function Shot({ s }: { s: (typeof shots)[number] }) {
  const [bars, setBars] = useState(s.bars);
  return (
    <div
      data-cursor="Hover"
      onPointerEnter={() => setBars(s.bars.map(() => 30 + Math.random() * 65))}
      className="flex w-[min(72vw,22rem)] shrink-0 snap-center flex-col gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-2 hover:border-accent"
    >
      <div
        className="flex h-52 items-end gap-1.5 rounded-[10px] p-4"
        style={{ background: "color-mix(in srgb, var(--accent) 10%, var(--bg))" }}
      >
        {bars.map((h, i) => (
          <i key={i} className="flex-1 rounded-t bg-accent opacity-85 transition-[height] duration-500" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div>
        <b className="text-xl">{s.label}</b><br />
        <small className="text-muted">{s.sub}</small>
      </div>
    </div>
  );
}

function Gallery() {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const dist = useMotionValue(0);
  const [distPx, setDistPx] = useState(0);
  const roomy = useMedia(ROOMY);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const x = useTransform([scrollYProgress, dist], ([p, d]: number[]) => -p * d);

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      const d = Math.max(0, track.current.scrollWidth - window.innerWidth);
      dist.set(d);
      setDistPx(d);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [dist]);

  return (
    <div ref={outer} className="relative roomy:h-[var(--gallery-h)]" style={{ "--gallery-h": `calc(100svh + ${distPx}px)` } as CSSProperties}>
      <div className="flex flex-col justify-center gap-8 py-20 roomy:sticky roomy:top-0 roomy:h-[100svh] roomy:overflow-hidden roomy:py-0">
        <div className="wrap w-full">
          <p className="eyebrow">What your client receives</p>
          <h2 className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-[1.05] tracking-[-0.03em]">
            Five deliverables, one pipeline. <span className="text-muted"><span className="hidden roomy:inline">Keep scrolling.</span><span className="roomy:hidden">Swipe across.</span></span>
          </h2>
        </div>
        <div className="snap-x snap-mandatory overflow-x-auto pb-4 pt-2 roomy:snap-none roomy:overflow-visible roomy:p-0">
          <motion.div ref={track} style={{ x: roomy ? x : 0 }} className="flex w-max gap-5 px-[clamp(1.1rem,4vw,2.5rem)]">
            {shots.map((s) => <Shot key={s.label} s={s} />)}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function Demos() {
  return (
    <Section id="demos" theme="ink" label="Work" pad={false}>
      <LeadChat />
      <Pipeline />
      <Gallery />
    </Section>
  );
}