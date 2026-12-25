"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Section from "./Section";
import Reveal from "./Reveal";
import Roll from "./Roll";
import { services } from "@/lib/automation";
import ServiceIcon from "./ServiceIcon";

function TiltCard({ s }: { s: (typeof services)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-3, 3]), { stiffness: 200, damping: 20 });

  function onMove(e: React.PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    el.style.setProperty("--sx", `${px * 100}%`);
    el.style.setProperty("--sy", `${py * 100}%`);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group relative h-full min-h-[17rem] overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-shadow hover:shadow-[0_30px_50px_-30px_rgba(10,31,68,0.4)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(340px circle at var(--sx, 50%) var(--sy, 50%), color-mix(in srgb, var(--accent) 16%, transparent), transparent 60%)",
        }}
      />
      <div className="relative">
        <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-line text-accent">
          <ServiceIcon name={s.icon} className="h-6 w-6" />
        </span>
        <h3 className="mb-3 text-2xl font-bold leading-tight tracking-tight">{s.title}</h3>
        <p className="text-muted">{s.body}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {s.tags.map((t) => (
            <li key={t} className="rounded-md border border-line px-2.5 py-0.5 text-[13px] text-muted">{t}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <Section id="services" theme="paper" label="Services">
      <div className="wrap">
        <Reveal className="mb-12">
          <p className="eyebrow">Services</p>
          <h2 className="h2">Systems agencies can resell.</h2>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <TiltCard s={s} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center gap-4 text-muted">
          <p>Not sure which one fits your clients?</p>
          <a href="#contact" className="group/roll rounded-[10px] bg-accent px-4 py-2 text-sm font-semibold text-accent-fg">
            <Roll>Book a call</Roll>
          </a>
        </Reveal>
      </div>
    </Section>
  );
}