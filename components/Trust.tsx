"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import Section from "./Section";
import Reveal from "./Reveal";
import { ease } from "@/lib/motion";

const kpis = [
  { id: "conv", label: "Conversions", to: 212, prefix: "", dec: 0, delta: "+11.0% WoW" },
  { id: "spend", label: "Spend", to: 4820, prefix: "$", dec: 0, delta: "+6.2% WoW" },
  { id: "cpa", label: "CPA", to: 22.74, prefix: "$", dec: 2, delta: "−4.3% WoW" },
  { id: "roas", label: "ROAS", to: 5.1, prefix: "", dec: 1, delta: "+8.3% WoW" },
];

type Tok = { t: string; id?: string; bad?: boolean };
const sentence: Tok[] = [
  { t: "Conversions rose " }, { t: "11%", id: "conv" },
  { t: " week over week while spend grew " }, { t: "6.2%", id: "spend" },
  { t: ". CPA fell to " }, { t: "$22.74", id: "cpa" },
  { t: ", and ROAS reached " }, { t: "5.1", id: "roas" }, { t: "." },
];
const checkable = sentence.map((s, i) => (s.id || s.bad ? i : -1)).filter((i) => i >= 0);

function Count({ to, prefix, dec, go }: { to: number; prefix: string; dec: number; go: boolean }) {
  const mv = useMotionValue(0);
  const text = useTransform(
    mv,
    (v) => `${prefix}${v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })}`
  );
  useEffect(() => {
    if (!go) return;
    const c = animate(mv, to, { duration: 1.5, ease });
    return () => c.stop();
  }, [go, mv, to]);
  return <motion.span>{text}</motion.span>;
}

function Num({ value, prefix = "" }: { value: number; prefix?: string }) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => prefix + Math.round(v).toLocaleString("en-US"));
  useEffect(() => {
    const c = animate(mv, value, { duration: 0.4, ease });
    return () => c.stop();
  }, [mv, value]);
  return <motion.span>{text}</motion.span>;
}

function Slider({
  label, value, onChange, min, max, step, shown,
}: { label: string; value: number; onChange: (v: number) => void; min: number; max: number; step: number; shown: string }) {
  return (
    <label className="mt-5 block">
      <span className="flex justify-between font-semibold">
        {label}<output className="tabular-nums text-accent">{shown}</output>
      </span>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(+e.target.value)}
        className="mt-1 h-7 w-full accent-accent"
      />
    </label>
  );
}

export default function Trust() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [active, setActive] = useState<number | null>(null);
  const [hold, setHold] = useState(false);

  const [clients, setClients] = useState(12);
  const [hours, setHours] = useState(0.75);
  const [rate, setRate] = useState(25);
  const savedHours = Math.round(clients * 4 * hours * 0.85);
  const value = savedHours * rate;
  useEffect(() => {
    if (!inView || hold) return;
    let k = 0;
    const id = setInterval(() => { setActive(checkable[k % checkable.length]); k++; }, 2200);
    return () => clearInterval(id);
  }, [inView, hold]);

  const cur = active !== null ? sentence[active] : null;
  const activeId = cur?.id;
  const source = kpis.find((k) => k.id === activeId);
  
  return (
    <Section id="trust" theme="paper" label="Accuracy">
      <div className="wrap">
        <div ref={ref} className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Why agencies trust it</p>
            <h2 className="h2">Built to be accurate first, impressive second.</h2>
            <p className="lead mb-8 mt-5"><span className="hidden fine:inline">Hover</span><span className="fine:hidden">Tap</span> a number. Every figure is matched to the data or rejected.</p>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="mb-4 font-mono text-xs text-muted">AI summary, checked against the fact sheet</p>
              <p className="text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-[1.45]">
                {sentence.map((s, i) =>
                  s.id || s.bad ? (
                    <button
                      key={i}
                      onPointerEnter={(e) => { if (e.pointerType === "mouse") { setHold(true); setActive(i); } }}
                      onPointerLeave={(e) => { if (e.pointerType === "mouse") setHold(false); }}
                      onClick={() => { setHold(true); setActive(i); }}
                      onFocus={() => { setHold(true); setActive(i); }}
                      onBlur={() => setHold(false)}
                      className={`rounded px-1 font-bold underline decoration-dotted underline-offset-4 transition-colors ${
                        active === i ? (s.bad ? "bg-bad text-white" : "bg-accent text-accent-fg") : ""
                      }`}
                    >
                      {s.t}
                    </button>
                  ) : (
                    <span key={i}>{s.t}</span>
                  )
                )}
              </p>
              <p className="mt-4 min-h-[1.5rem] font-mono text-xs text-ok">
                {source && `✓ matches fact sheet: ${source.label} ${source.prefix}${source.to.toLocaleString("en-US")} (${source.delta})`}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {kpis.map((k) => {
              const on = activeId === k.id;
              return (
                <motion.div
                  key={k.id}
                  animate={{ scale: on ? 1.04 : 1 }}
                  transition={{ duration: 0.3, ease }}
                  className={`rounded-2xl border bg-surface p-5 transition-colors ${on ? "border-accent" : "border-line"}`}
                >
                  <small className="text-muted">{k.label}</small>
                  <b className="block text-4xl leading-tight tabular-nums">
                    <Count to={k.to} prefix={k.prefix} dec={k.dec} go={inView} />
                  </b>
                  <em className="text-[13px] not-italic text-accent">{k.delta}</em>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ROI calculator */}
        <Reveal className="mt-16">
          <div className="grid gap-8 rounded-2xl border border-line bg-surface p-8 md:grid-cols-2">
            <div>
              <p className="eyebrow">Estimate your savings</p>
              <h3 className="text-[1.8rem] font-bold leading-tight tracking-tight">What would automated reporting give back?</h3>
              <Slider label="Clients" value={clients} onChange={setClients} min={1} max={50} step={1} shown={String(clients)} />
              <Slider label="Hours per manual report" value={hours} onChange={setHours} min={0.25} max={6} step={0.25} shown={`${hours} h`} />
              <Slider label="Team cost per hour" value={rate} onChange={setRate} min={5} max={100} step={5} shown={`$${rate}`} />
            </div>
            <div>
              <small className="text-muted">Estimated hours saved per month (4 weekly reports per client, ~85% less manual work)</small>
              <b className="block text-[clamp(2.4rem,5vw,4rem)] leading-none tracking-[-0.04em] tabular-nums"><Num value={savedHours} /></b>
              <div className="my-6">
                <small className="text-muted">Manual</small>
                <div className="mb-4 mt-1 h-3 overflow-hidden rounded-md bg-line"><i className="block h-full w-full bg-accent" /></div>
                <small className="text-muted">Automated</small>
                <div className="mt-1 h-3 overflow-hidden rounded-md bg-line"><i className="block h-full w-[15%] bg-ok" /></div>
              </div>
              <small className="text-muted">Estimated value per month</small>
              <b className="block text-[clamp(2.4rem,5vw,4rem)] leading-none tracking-[-0.04em] tabular-nums text-ok">
                <Num value={value} prefix="$" />
              </b>
              <small className="text-muted">An illustrative estimate, not a quote.</small>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}