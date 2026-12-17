"use client";
import Section from "../Section";
import Reveal from "../Reveal";
import { site } from "@/lib/site";

const skills = ["Python", "Machine learning", "DVC", "FastAPI", "Docker", "pandas", "LLM APIs", "Next.js", "TypeScript"];

const facts = [
  { k: "Studying", v: "BS Artificial Intelligence, FAST-NUCES Chiniot-Faisalabad (2023–2027)" },
  { k: "Based in", v: "Faisalabad, Pakistan" },
  { k: "Founder", v: "Aghaaz, since June 2026" },
  { k: "Open to", v: "AI/ML internships and automation projects" },
];

export default function HubAbout() {
  return (
    <Section id="about" theme="navy" label="About">
      <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="h2 max-w-[16ch]">Systems that do real work.</h2>
          <div className="mt-6 max-w-[38rem] space-y-4 text-[17px] text-muted">
            <p>
              I&rsquo;m an AI undergraduate at FAST-NUCES. I like building systems that do real work and can be
              checked. Recently that has meant a reporting tool where code calculates every number and the AI&rsquo;s
              commentary is verified against it, an ad copy pipeline where nothing is exported without human
              approval, and a model service for breast cancer triage with 97.5% malignant recall on its held-out
              test set.
            </p>
            <p>
              I also founded{" "}
              <a href={site.aghaazUrl} target="_blank" rel="noreferrer" className="text-fg underline decoration-accent underline-offset-4">
                Aghaaz
              </a>
              , an agency covering web, design, video, Meta ads and AI automation. I lead the ads, web and AI side,
              and we have worked with six brands across construction, marble, events and cars.
            </p>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {skills.map((s) => (
              <li key={s} className="rounded-full border border-line px-3.5 py-1.5 text-sm">
                {s}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="divide-y divide-line rounded-[18px] border border-line bg-surface">
            {facts.map((f) => (
              <div key={f.k} className="grid grid-cols-[6.5rem_1fr] gap-4 px-5 py-4">
                <dt className="font-mono text-xs text-muted">{f.k}</dt>
                <dd className="text-[15px]">{f.v}</dd>
              </div>
            ))}
          </dl>
          <a
            href={site.aghaazUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="Visit"
            className="mt-4 flex items-center justify-between rounded-[18px] border border-line px-5 py-4 transition hover:border-accent"
          >
            <span>
              <b className="block">Aghaaz</b>
              <span className="text-sm text-muted">Web, design, video, ads and AI automation</span>
            </span>
            <span className="text-accent">aghaaz.agency ↗</span>
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
