"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "../Section";
import Magnetic from "../Magnetic";
import Roll from "../Roll";
import Headline from "../Headline";
import { dur, ease } from "@/lib/motion";
import type { WebProject } from "@/lib/web";

const short: Record<string, string> = {
  faisalabadtimes: "FaisalabadTimes", "truckin-way": "Truckin Way", toss8: "Toss8", boxit: "BoxIt",
  dhanak: "Dhanak", "beacon-of-hope": "Beacon of Hope", "aghaaz-site": "Aghaaz",
};
const host = (u?: string) => (u ? new URL(u).hostname.replace(/^www\./, "") : "");

function Preview({ url, title }: { url: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(640);
  // Narrow screens preview the phone layout, so the text stays readable.
  const [vw, vh] = w < 520 ? [390, 600] : [1280, 800];
  const scale = w / vw;
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    setW(el.clientWidth);
    return () => ro.disconnect();
  }, []);
  return (
    <div>
      <div ref={box} className="relative w-full overflow-hidden rounded-[12px] border border-line bg-bg" style={{ height: vh * scale }}>
        <iframe
          src={url}
          title={`${title} live preview`}
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin"
          className="absolute left-0 top-0 origin-top-left border-0"
          style={{ width: vw, height: vh, transform: `scale(${scale})` }}
        />
      </div>
      <p className="mt-2 text-xs text-muted">If this stays blank, the site blocks previews. Use Live site to open it.</p>
    </div>
  );
}

export default function WebHero({ projects, calUrl }: { projects: WebProject[]; calUrl: string }) {
  const [i, setI] = useState(0);
  const [preview, setPreview] = useState(false);
  const p = projects[i];
  const pick = (n: number) => { setI(n); setPreview(false); };

  return (
    <Section id="top" theme="paper" label="Intro" pad={false}>
      <div className="relative overflow-hidden">
        <div className="aurora" aria-hidden />
        <div className="wrap relative grid items-center gap-12 pb-20 pt-32 sm:pt-40 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Link href="/" className="font-mono text-sm text-muted hover:text-accent">← All work</Link>
            <p className="eyebrow mt-6">03 · Businesses</p>
            <Headline
              text={"Sites that take\nbookings, orders\nand tickets."}
              accent={["bookings", "orders", "tickets"]}
              className="text-[clamp(2.3rem,5vw,4.3rem)] font-[650] leading-[1.04] tracking-[-0.035em]"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur.base, ease, delay: 1.7 }}
              className="lead mt-6 max-w-[34rem]"
            >
              I build the site, the admin side and the checkout or booking flow, and I do the work myself. Delivered through
              Aghaaz, my agency.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur.base, ease, delay: 1.8 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Magnetic>
                <a href={calUrl} target="_blank" rel="noreferrer" className="group/roll inline-block rounded-[10px] bg-accent px-6 py-3.5 font-semibold text-accent-fg">
                  <Roll>Book a 15-minute call</Roll>
                </a>
              </Magnetic>
              <a href="#match" className="rounded-[10px] border border-line px-6 py-3.5 font-semibold transition hover:border-accent hover:text-accent">
                What do you need?
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur.hero, ease, delay: 1.3 }}
            className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_30px_70px_-34px_rgba(10,31,68,.5)]"
          >
            <div className="flex items-center gap-3 border-b border-line bg-bg/70 px-4 py-2.5">
              <span className="flex gap-1.5" aria-hidden>
                <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </span>
              <span className="min-w-0 flex-1 truncate rounded-md bg-surface px-3 py-1 font-mono text-[11px] text-muted ring-1 ring-line">{host(p.demo)}</span>
            </div>
            <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-line px-2 py-2">
              {projects.map((x, n) => (
                <button
                  key={x.slug}
                  role="tab"
                  aria-selected={n === i}
                  onClick={() => pick(n)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-sm transition ${n === i ? "bg-accent font-semibold text-accent-fg" : "text-muted hover:text-fg"}`}
                >
                  {short[x.slug] ?? x.title}
                </button>
              ))}
            </div>
            <div className="min-h-[21rem] p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div key={p.slug + preview} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }}>
                  {preview && p.demo ? (
                    <Preview url={p.demo} title={p.title} />
                  ) : (
                    <>
                      <p className="font-mono text-xs text-muted">{p.kind}</p>
                      <h2 className="mt-2 text-2xl font-bold leading-tight tracking-[-0.02em]">{p.title}</h2>
                      <p className="mt-4 text-[clamp(2rem,4vw,2.8rem)] font-bold leading-none tracking-tight text-accent">{p.fact.value}</p>
                      <p className="mt-2 text-sm text-muted">{p.fact.label}</p>
                      <p className="mt-5 text-[15px] text-muted">{p.summary}</p>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
              <div className="mt-6 flex flex-wrap gap-3">
                {p.demo && (
                  <button onClick={() => setPreview((v) => !v)} className="rounded-[10px] border border-line px-4 py-2.5 text-[15px] font-semibold transition hover:border-accent hover:text-accent">
                    {preview ? "Back to details" : "Load live preview"}
                  </button>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer" data-cursor="Open" className="rounded-[10px] bg-accent px-4 py-2.5 text-[15px] font-semibold text-accent-fg">
                    Live site ↗
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="rounded-[10px] border border-line px-4 py-2.5 text-[15px] font-semibold transition hover:border-accent hover:text-accent">
                    Code ↗
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
