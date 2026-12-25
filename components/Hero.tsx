"use client";
import { Fragment, useEffect, useRef } from "react";
import Link from "next/link";
import {
  animate, motion, useAnimationFrame, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform,
} from "framer-motion";
import Magnetic from "./Magnetic";
import Section from "./Section";
import Roll from "./Roll";
import { dur, ease } from "@/lib/motion";
import { marquee, profile } from "@/lib/automation";

const words = ["Client", "reports", "in", "minutes.", "Lead", "replies", "in", "seconds."];
const sheet = ["Spend", "Conv.", "CPA", "ROAS", "$4,8?0", "212", "#REF!", "—", "4820", "2l2", "22.7", "#DIV/0!"];
const pings = ["“Where is my weekly report?”", "New lead waiting 6h 12m", "3 messages unanswered"];

function Count({ to, prefix = "", dec = 0, delay = 0 }: { to: number; prefix?: string; dec?: number; delay?: number }) {
  const mv = useMotionValue(0);
  const text = useTransform(
    mv,
    (v) => `${prefix}${v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })}`
  );
  useEffect(() => {
    const c = animate(mv, to, { duration: 1.5, ease, delay });
    return () => c.stop();
  }, [mv, to, delay]);
  return <motion.span>{text}</motion.span>;
}

function Lens() {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const size = useRef({ w: 0, h: 0 });
  const radius = useRef(150);
  const active = useRef(false);
  const resume = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const ready = useRef(false);

  const x = useSpring(0, { stiffness: 140, damping: 22, mass: 0.6 });
  const y = useSpring(0, { stiffness: 140, damping: 22, mass: 0.6 });
  const r = useSpring(0, { stiffness: 120, damping: 20 });
  const d = useTransform(r, (v) => v * 2);
  const clip = useMotionTemplate`circle(${r}px at ${x}px ${y}px)`;

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      size.current = { w: el.clientWidth, h: el.clientHeight };
      radius.current = Math.max(100, Math.min(190, el.clientWidth * 0.22));
    };
    measure();
    x.set(size.current.w * 0.5);
    y.set(size.current.h * 0.5);
    const ro = new ResizeObserver(() => { measure(); if (ready.current) r.set(radius.current); });
    ro.observe(el);
    const t = setTimeout(() => { ready.current = true; r.set(radius.current); }, 1700);
    return () => { clearTimeout(t); clearTimeout(resume.current); ro.disconnect(); };
  }, [x, y, r]);

  useAnimationFrame((t) => {
    if (active.current || reduce || t < 2100) return;
    const { w, h } = size.current;
    x.set(w * (0.5 + 0.3 * Math.sin(t / 2400)));
    y.set(h * (0.5 + 0.2 * Math.sin(t / 1700 + 1)));
  });

  function move(e: React.PointerEvent<HTMLDivElement>) {
    const b = e.currentTarget.getBoundingClientRect();
    clearTimeout(resume.current);
    active.current = true;
    x.set(e.clientX - b.left);
    y.set(e.clientY - b.top);
  }
  // After a touch the lens stays put for a moment, so the reader can see what it uncovered.
  function leave(e: React.PointerEvent) {
    clearTimeout(resume.current);
    if (e.pointerType === "mouse") active.current = false;
    else resume.current = setTimeout(() => { active.current = false; }, 2500);
  }

  return (
    <div
      ref={stage}
      data-cursor="Drag"
      onPointerMove={move}
      onPointerDown={move}
      onPointerLeave={leave}
      onPointerCancel={leave}
      onPointerUp={(e) => { if (e.pointerType !== "mouse") leave(e); }}
      className="relative isolate h-[clamp(21rem,42vw,29rem)] w-full touch-pan-y select-none overflow-hidden rounded-[18px] border border-line shadow-[0_30px_60px_-30px_rgba(10,31,68,0.35)]"
    >
      {/* BEFORE */}
      <div className="absolute inset-0 bg-[#dfe1e6] p-4 text-[#2b3340]" style={{ filter: "saturate(.5)" }}>
        <span className="text-[13px] font-semibold opacity-80">Before: the manual way</span>
        <div className="absolute left-[4%] top-[14%] w-[88%] sm:top-[17%] sm:w-[min(52%,22rem)] -rotate-[1.5deg] rounded-lg border border-black/15 bg-white/70 p-2 font-mono text-[11px]">
          <b className="font-medium">reports_FINAL_v7.xlsx</b>
          <div className="mt-1 grid grid-cols-4 gap-px">
            {sheet.map((c, i) => (
              <span key={i} className={`bg-white px-1.5 py-1 ${c.startsWith("#") ? "text-[#b3261e]" : ""}`}>{c}</span>
            ))}
          </div>
        </div>
        <div className="absolute left-[4%] right-[4%] top-[52%] space-y-2 sm:left-auto sm:top-[15%] sm:w-[min(44%,15rem)]">
          {pings.map((p) => (
            <div key={p} className="rounded-[10px] border border-black/15 bg-white/70 px-3 py-2 text-[13px]">{p}</div>
          ))}
        </div>
        <div className="absolute bottom-[9%] right-[8%] hidden rotate-[4deg] bg-[#ecd97c] p-3 text-[13px] font-semibold text-[#4a3f0a] sm:block">
          Send reports by Friday!
        </div>
      </div>

      {/* AFTER (revealed by the lens) */}
      <motion.div data-theme="navy" style={{ clipPath: clip }} className="absolute inset-0 bg-bg p-4 text-fg">
        <span className="text-[13px] font-semibold text-accent">After: the automated system</span>

        <div className="absolute left-[4%] top-[14%] w-[92%] rounded-xl sm:top-[17%] sm:w-[min(52%,22rem)] border border-line bg-surface p-3">
          <small className="font-mono text-[11px] text-muted">Weekly report · Oct 12–18</small>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[
              { k: "Spend", to: 4820, prefix: "$", dec: 0, delta: "+6.2%" },
              { k: "Conversions", to: 212, prefix: "", dec: 0, delta: "+11.0%" },
              { k: "CPA", to: 22.74, prefix: "$", dec: 2, delta: "−4.3%" },
            ].map((m) => (
              <div key={m.k}>
                <small className="block text-[11px] text-muted">{m.k}</small>
                <b className="block text-xl leading-tight tabular-nums sm:text-2xl">
                  <Count to={m.to} prefix={m.prefix} dec={m.dec} delay={1.8} />
                </b>
                <em className="text-xs not-italic text-accent">{m.delta}</em>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          aria-hidden
          className="absolute left-[4%] top-[87%] sm:left-[30%] sm:top-[63%] rounded-md border-2 border-ok px-3 py-0.5 font-bold text-ok"
          initial={{ opacity: 0, scale: 2 }}
          animate={{ opacity: [0, 1, 1, 0], scale: [2, 1, 1, 1] }}
          transition={{ duration: 5, times: [0, 0.08, 0.88, 1], repeat: Infinity, ease: "easeOut", delay: 1.8 }}
        >
          ✓ Verified
        </motion.div>

        <div className="absolute left-[4%] right-[4%] top-[52%] space-y-2 sm:left-auto sm:top-[15%] sm:w-[min(44%,15rem)]">
          <div className="rounded-[10px] border border-line bg-surface px-3 py-2 text-[13px]">
            <b className="text-accent">Hot lead · score 86</b><br />Replied in 12s, team alerted
          </div>
          <div className="rounded-[10px] border border-line bg-surface px-3 py-2 text-[13px]">✓ Logged to CRM</div>
        </div>
      </motion.div>

      {/* lens ring */}
      <motion.div aria-hidden style={{ x, y }} className="pointer-events-none absolute left-0 top-0 z-10">
        <motion.div
          style={{ width: d, height: d }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-white/80 shadow-[0_0_0_1px_rgba(0,0,0,0.25)]"
        />
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const h1 = useRef<HTMLHeadingElement>(null);
  const pt = useRef({ x: -9999, y: -9999 });
  const raf = useRef(0);

  // letters get heavier near the cursor
  function paintType() {
    raf.current = 0;
    const el = h1.current;
    if (!el) return;
    const letters = el.querySelectorAll<HTMLElement>("[data-l]");
    const rects = Array.from(letters, (l) => l.getBoundingClientRect());
    letters.forEach((l, i) => {
      const r = rects[i];
      const dist = Math.hypot(pt.current.x - (r.left + r.width / 2), pt.current.y - (r.top + r.height / 2));
      l.style.fontWeight = String(Math.round(650 + Math.max(0, 1 - dist / 200) * 150));
    });
  }
  function onMove(e: React.PointerEvent) {
    pt.current = { x: e.clientX, y: e.clientY };
    if (!raf.current) raf.current = requestAnimationFrame(paintType);
  }
  function onLeave() {
    pt.current = { x: -9999, y: -9999 };
    if (!raf.current) raf.current = requestAnimationFrame(paintType);
  }
  useEffect(() => () => { if (raf.current) cancelAnimationFrame(raf.current); }, []);

  return (
    <Section theme="paper" id="top" label="Intro" pad={false}>
      <div className="wrap pb-12 pt-32">
        <Link href="/" className="font-mono text-sm text-muted hover:text-accent">← All work</Link>
        <p className="eyebrow mt-5">{profile.name} · AI and automation</p>
        <motion.h1
          ref={h1}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          initial="hidden" animate="show"
          variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.9 } } }}
          className="max-w-[28ch] text-[clamp(2.4rem,5.4vw,4.8rem)] font-[650] leading-[1.05] tracking-[-0.03em]"
        >
          {words.map((w, wi) => (
            <Fragment key={wi}>
              <span className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                <motion.span
                  className={`inline-block ${wi >= 4 ? "text-muted" : ""}`}
                  variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { duration: dur.hero, ease } } }}
                >
                  {w.split("").map((ch, ci) => (
                    <span key={ci} data-l className="inline-block" style={{ fontWeight: 650, transition: "font-weight .3s" }}>
                      {ch}
                    </span>
                  ))}
                  {"\u00A0"}
                </motion.span>
              </span>
              {wi === 3 && <br />}
            </Fragment>
          ))}
        </motion.h1>

        <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur.base, ease, delay: 1.7 }}
            className="lead"
          >
            {profile.tagline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur.base, ease, delay: 1.8 }}
            className="flex flex-wrap gap-3"
          >
            <Magnetic>
              <a href="#contact" className="group/roll inline-block rounded-[10px] bg-accent px-6 py-3.5 font-semibold text-accent-fg">
                <Roll>Book a 15-minute call</Roll>
              </a>
            </Magnetic>
            <a href="#demos" className="inline-block rounded-[10px] border border-line px-6 py-3.5 font-semibold">
              See the work
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur.hero, ease, delay: 1.9 }}
          className="mt-12"
        >
          <Lens />
          <div className="mt-3 flex flex-wrap justify-between gap-4 text-sm text-muted">
            <span>{profile.studio} · Final-year BSAI · {profile.timezone}</span>
            <span><span className="hidden fine:inline">Move</span><span className="fine:hidden">Drag sideways</span> across the panel to see the difference</span>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-muted">
            {marquee.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </motion.div>
      </div>
    </Section>
  );
}