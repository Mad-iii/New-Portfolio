"use client";
import { useState } from "react";
import Section from "./Section";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import Aurora from "./Aurora";
import Roll from "./Roll";
import { profile } from "@/lib/automation";
import Logo from "./Logo";
import ScrollFillText from "./ScrollFillText";

const defaultCopy = {
  eyebrow: "Book a call",
  heading: "Let\u2019s put your clients\u2019 reports on autopilot.",
  lead: "15 minutes, no pitch deck. We look at where your team loses time and decide if a pilot makes sense.",
};

export default function Contact({ text = defaultCopy }: { text?: typeof defaultCopy }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard?.writeText(profile.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Section id="contact" theme="ink" label="Contact" className="overflow-hidden pb-8">
      <Aurora />
      <div className="wrap relative">
        <Reveal>
          <p className="eyebrow">{text.eyebrow}</p>
          <h2 className="max-w-[15ch] text-[clamp(2.4rem,6.4vw,5.4rem)] font-bold leading-[1.05] tracking-[-0.03em]">
            {text.heading}
          </h2>
          <p className="lead mb-8 mt-6">
            {text.lead}
          </p>
        </Reveal>

        <div className="flex flex-wrap gap-3">
          <Magnetic>
            <a
              href={profile.calUrl} target="_blank" rel="noreferrer"
              className="group/roll inline-block rounded-[10px] bg-accent px-6 py-3.5 font-semibold text-accent-fg"
            >
              <Roll>Book a 15-minute call</Roll>
            </a>
          </Magnetic>
          <button onClick={copy} className="rounded-[10px] border border-line px-6 py-3.5 font-semibold">
            {copied ? "Email copied" : "Copy email"}
          </button>
        </div>

        <ScrollFillText className="mt-16 w-max select-none whitespace-nowrap text-[15vw] font-extrabold leading-[0.9] tracking-[-0.05em]">
          Mahd Sadiq
        </ScrollFillText>

        <footer className="flex flex-wrap justify-between gap-4 border-t border-line pt-4 text-sm text-muted">
          <span className="flex items-center gap-2"><Logo className="h-5 w-5" />© 2026 {profile.name} · {profile.studio}</span>
          <span className="flex gap-4">
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-fg">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-fg">LinkedIn</a>
            <span>{profile.email}</span>
          </span>
        </footer>
      </div>
    </Section>
  );
}