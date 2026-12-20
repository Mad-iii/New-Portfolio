"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import Section from "../Section";
import { ease } from "@/lib/motion";

const stages = [
  { title: "Buy", body: "Public ticket sales on the client site. The customer picks a ticket and pays on a page built for the event." },
  { title: "Email", body: "The ticket is emailed as a PDF with a QR code, so there is nothing to print or log in to on the day." },
  { title: "Scan", body: "Staff sign in to a gate scanner login and scan each QR code on the day." },
  { title: "Manage", body: "The organiser has an admin portal. The client site, admin portal and API are three apps, deployed separately." },
];

// Deterministic pseudo-QR pattern, only for illustration.
const cells = Array.from({ length: 81 }, (_, i) => ((i * 7 + (i >> 3) * 5 + 3) % 5) < 2);
const finder = (r: number, c: number) => (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);

function Qr({ size = 120 }: { size?: number }) {
  return (
    <div className="grid grid-cols-9 gap-[2px] rounded-md bg-white p-2" style={{ width: size, height: size }} aria-hidden>
      {cells.map((on, i) => {
        const r = Math.floor(i / 9), c = i % 9;
        return <i key={i} className={finder(r, c) || on ? "bg-[#0a1f44]" : "bg-white"} />;
      })}
    </div>
  );
}

function Screen({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="space-y-4 p-6">
        <div className="h-24 rounded-xl bg-gradient-to-br from-accent/40 to-accent/5" />
        <div className="h-3 w-2/3 rounded bg-fg/20" />
        <div className="h-3 w-1/2 rounded bg-fg/10" />
        <div className="flex items-center justify-between rounded-xl border border-line p-4">
          <span className="text-sm">Ticket</span>
          <span className="flex items-center gap-3 font-mono text-sm"><i className="grid h-7 w-7 place-items-center rounded-md border border-line not-italic">−</i>1<i className="grid h-7 w-7 place-items-center rounded-md border border-line not-italic">+</i></span>
        </div>
        <div className="rounded-xl bg-accent py-3 text-center font-semibold text-accent-fg">Buy ticket</div>
      </div>
    );
  if (i === 1)
    return (
      <div className="space-y-4 p-6">
        <div className="rounded-xl border border-line p-4">
          <small className="font-mono text-[11px] text-muted">Inbox</small>
          <p className="mt-1 font-semibold">Your ticket is here</p>
          <p className="text-sm text-muted">ticket.pdf attached</p>
        </div>
        <div className="flex items-center gap-5 rounded-xl border border-line bg-bg/50 p-4">
          <Qr />
          <div className="space-y-2">
            <div className="h-3 w-28 rounded bg-fg/25" />
            <div className="h-3 w-20 rounded bg-fg/10" />
            <span className="inline-block rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">PDF · QR</span>
          </div>
        </div>
      </div>
    );
  if (i === 2)
    return (
      <div className="grid place-items-center gap-5 p-6">
        <div className="relative grid h-44 w-44 place-items-center overflow-hidden rounded-2xl border-2 border-dashed border-accent/60">
          <Qr size={104} />
          <motion.i
            className="absolute inset-x-0 h-0.5 bg-accent shadow-[0_0_14px_var(--accent)]"
            animate={{ top: ["8%", "92%", "8%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.8, 1, 1, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, times: [0, 0.45, 0.9, 1] }}
          className="rounded-lg border-2 border-ok px-4 py-1 font-bold text-ok"
        >
          ✓ Valid ticket
        </motion.div>
      </div>
    );
  return (
    <div className="space-y-3 p-6">
      {[["Client site", "public"], ["Admin portal", "organiser"], ["API", "backend"]].map(([t, s]) => (
        <div key={t} className="flex items-center justify-between rounded-xl border border-line p-4">
          <span className="font-semibold">{t}</span>
          <span className="flex items-center gap-2 font-mono text-xs text-muted"><i className="h-2 w-2 rounded-full bg-ok" />{s}</span>
        </div>
      ))}
      <p className="pt-1 font-mono text-xs text-muted">deployed separately</p>
    </div>
  );
}

export default function TicketJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setActive(Math.min(stages.length - 1, Math.max(0, Math.floor(v * stages.length))))
  );

  function jump(i: number) {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((el.offsetHeight - window.innerHeight) * (i + 0.5)) / stages.length, behavior: "smooth" });
  }
  const s = stages[active];

  return (
    <Section id="journey" theme="ink" label="Journey" pad={false}>
      <div ref={ref} className="relative" style={{ height: `${stages.length * 80 + 60}vh` }}>
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden pt-12">
          <div className="wrap grid w-full items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Scroll · FaisalabadTimes</p>
              <h2 className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-[1.05] tracking-[-0.03em]">One ticket, from purchase to the gate.</h2>
              <div className="my-5 flex gap-1.5">
                {stages.map((x, i) => (
                  <button
                    key={x.title}
                    onClick={() => jump(i)}
                    className={`h-9 flex-1 rounded-lg border text-xs ${i === active ? "border-accent bg-accent font-semibold text-accent-fg" : "border-line text-muted"}`}
                  >
                    {x.title}
                  </button>
                ))}
              </div>
              <p className="font-mono text-[13px] text-accent">Step {active + 1} of {stages.length} · {s.title}</p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={active}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease }}
                  className="mb-3 mt-2 min-h-[6.5rem] text-muted"
                >
                  {s.body}
                </motion.p>
              </AnimatePresence>
              <a href="https://www.faisalabadtimes.co/" target="_blank" rel="noreferrer" className="text-sm underline underline-offset-4">Live site ↗</a>
            </div>

            <div className="lg:col-span-7">
              <div className="mx-auto max-w-[30rem] overflow-hidden rounded-[22px] border border-line bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,.7)]">
                <div className="border-b border-line bg-bg/60 px-4 py-2.5 font-mono text-[11px] text-muted">
                  {["faisalabadtimes.co", "mail", "gate scanner", "admin portal"][active]} · illustrative screen
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.3, ease }}
                    className="min-h-[22rem]"
                  >
                    <Screen i={active} />
                  </motion.div>
                </AnimatePresence>
                <div className="h-[3px] bg-line"><motion.div style={{ scaleX: bar }} className="h-full origin-left bg-accent" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
