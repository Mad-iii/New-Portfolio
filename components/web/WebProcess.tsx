"use client";
import { useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
import Section from "../Section";
import Reveal from "../Reveal";

const steps = [
  { title: "A 15-minute call", body: "Tell me what the business does and how customers reach you today." },
  { title: "What I would build", body: "I say what I would build and what it would take, before anything starts." },
  { title: "I build it myself", body: "The site, the admin side and the checkout or booking flow. The work is mine, not passed to a team." },
  { title: "Delivered through Aghaaz", body: "Client work goes out through my agency, Aghaaz." },
];

function Step({ i, title, body }: { i: number; title: string; body: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const on = useInView(ref, { margin: "-45% 0px -45% 0px" });
  return (
    <li ref={ref} className="relative pb-16 pl-16 last:pb-0">
      <motion.span
        animate={{ scale: on ? 1.15 : 1 }}
        className={`absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm transition-colors ${on ? "border-accent bg-accent text-accent-fg" : "border-line bg-bg text-muted"}`}
      >
        {i + 1}
      </motion.span>
      <h3 className={`text-[1.9rem] font-bold tracking-tight transition-colors ${on ? "text-fg" : "text-muted"}`}>{title}</h3>
      <p className="mt-2 max-w-[28rem] text-muted">{body}</p>
    </li>
  );
}

export default function WebProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <Section id="process" theme="navy" label="Process">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <p className="eyebrow">Process</p>
          <h2 className="h2">From a call to a site that takes bookings.</h2>
        </Reveal>
        <div ref={ref} className="relative lg:col-span-7">
          <div aria-hidden className="absolute left-5 top-0 h-full w-0.5 bg-line" />
          <motion.div aria-hidden style={{ scaleY }} className="absolute left-5 top-0 h-full w-0.5 origin-top bg-accent" />
          <ol>{steps.map((s, i) => <Step key={s.title} i={i} {...s} />)}</ol>
        </div>
      </div>
    </Section>
  );
}
