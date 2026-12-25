import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/study/Shell";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import type { NavItem } from "@/components/Nav";
import { cases, links } from "@/lib/automation";
import { projectHref, projectsIn } from "@/lib/projects";

const title = "AI and automation work | Mahd Sadiq";
const description =
  "Lead follow-up, client reporting, retrieval chatbots, agents and voice. Projects by Mahd Sadiq, with live demos and code.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

const items: NavItem[] = [
  { id: "home", label: "Home", icon: "home", href: "/" },
  { id: "flow", label: "Lead follow-up", icon: "process" },
  { id: "automation", label: "Automation", icon: "services" },
  { id: "ai", label: "AI apps", icon: "demos" },
  { id: "skills", label: "Skills and about", icon: "about" },
];

const contact = {
  eyebrow: "Get in touch",
  heading: "Need someone to build this?",
  lead: "I\u2019m open to roles, internships and project work in AI and automation. Email is fastest, or book 15 minutes.",
};

const flow = [
  ["Enquiry", "A lead arrives by chat or form."],
  ["Instant reply", "They get an answer within seconds."],
  ["Qualify", "3 to 4 questions on need, timing and budget."],
  ["Score", "AI sorts the lead into hot, warm or cold."],
  ["Log", "Every lead is saved to a Google Sheet CRM."],
  ["Alert", "Hot leads reach the team straight away."],
];

const skills = [
  ["Automation", "Python, pandas, Google Apps Script, GitHub Actions, scheduled jobs, PDF and email delivery"],
  ["LLM apps", "Retrieval (RAG), multi-agent workflows, tool calling, output validation, model fallback"],
  ["Shipping it", "FastAPI, Next.js, TypeScript, Docker, Vercel, Hugging Face Spaces"],
];

type CardProps = {
  title: string;
  summary: string;
  proof: { value: string; label: string };
  check: string;
  demo?: string;
  repo?: string;
  study?: string;
};

const ghost =
  "rounded-[10px] border border-line px-4 py-2.5 text-[15px] font-semibold transition hover:border-accent hover:text-accent";

function Card({ title, summary, proof, check, demo, repo, study }: CardProps) {
  return (
    <article className="flex h-full flex-col rounded-[20px] border border-line bg-surface p-6 sm:p-7">
      <b className="block text-3xl font-bold tabular-nums tracking-tight text-accent">{proof.value}</b>
      <span className="text-sm text-muted">{proof.label}</span>
      <h3 className="mt-5 text-[1.45rem] font-bold leading-tight tracking-[-0.02em]">{title}</h3>
      <p className="mt-3 text-[16px] text-muted">{summary}</p>
      <p className="mt-4 text-[15px]">{check}</p>
      <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
        {demo && (
          <a
            href={demo} target="_blank" rel="noreferrer" aria-label={`Live demo: ${title}`}
            className="rounded-[10px] bg-accent px-4 py-2.5 text-[15px] font-semibold text-accent-fg"
          >
            Live demo ↗
          </a>
        )}
        {study && <Link href={study} aria-label={`Case study: ${title}`} className={ghost}>Case study →</Link>}
        {repo && (
          <a href={repo} target="_blank" rel="noreferrer" aria-label={`Code: ${title}`} className={ghost}>Code ↗</a>
        )}
      </div>
    </article>
  );
}

const checks: Record<string, string> = {
  reporting: "Every number the AI writes is matched to a fact sheet, or the text is rejected.",
  creative: "Code checks every variant, and nothing is exported without a human approval.",
};

export default function AiAutomation() {
  const automation = cases.filter((c) => c.id !== "lead");
  const ai = projectsIn("ai");

  return (
    <Shell items={items} contact={contact}>
      <Section id="top" theme="navy" label="Intro" className="pt-32! sm:pt-40!">
        <div className="wrap">
          <Reveal>
            <Link href="/" className="font-mono text-sm text-muted hover:text-accent">← All work</Link>
            <p className="eyebrow mt-6">Mahd Sadiq · AI undergraduate · Pakistan (UTC+5)</p>
            <h1 className="max-w-[14ch] text-[clamp(2.6rem,7vw,5.6rem)] font-bold leading-[1.02] tracking-[-0.035em]">
              AI and automation that does real work.
            </h1>
            <p className="lead mt-6">
              I build lead follow-up, reporting, chatbots, agents and voice tools. Try the demos or read the code.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={links.leadDemo} target="_blank" rel="noreferrer"
                className="rounded-[10px] bg-accent px-6 py-3.5 font-semibold text-accent-fg"
              >
                Try the lead follow-up demo ↗
              </a>
              <a
                href="#automation"
                className="rounded-[10px] border border-line px-6 py-3.5 font-semibold transition hover:border-accent hover:text-accent"
              >
                See all projects
              </a>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="flow" theme="paper" label="Lead follow-up">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Lead follow-up</p>
            <h2 className="h2 max-w-[18ch]">From first message to hot-lead alert.</h2>
            <p className="lead mt-5">
              Built around a dental clinic, where leads often wait hours for a reply. This is a demo, not live client data.
            </p>
          </Reveal>
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {flow.map(([t, b], i) => (
              <li key={t}>
                <Reveal delay={i * 0.05} className="h-full">
                  <div className="h-full rounded-[16px] border border-line bg-surface p-5">
                    <span className="font-mono text-sm text-accent">{i + 1}</span>
                    <b className="mt-1 block text-lg">{t}</b>
                    <span className="mt-1 block text-[15px] text-muted">{b}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={links.leadDemo} target="_blank" rel="noreferrer"
              className="rounded-[10px] bg-accent px-5 py-3 font-semibold text-accent-fg"
            >
              Try it live ↗
            </a>
          </div>
        </div>
      </Section>

      <Section id="automation" theme="mist" label="Automation">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Automation</p>
            <h2 className="h2 max-w-[18ch]">Repeat work, handled and checked.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {automation.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.06} className="h-full">
                <Card
                  title={c.title} summary={c.summary} proof={c.metric!} check={checks[c.id]}
                  demo={c.demo} repo={c.repo} study="/automation#cases"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section id="ai" theme="paper" label="AI apps">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">AI apps</p>
            <h2 className="h2 max-w-[18ch]">Chatbots, agents and voice.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {ai.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.06} className="h-full">
                <Card
                  title={p.title} summary={p.summary} proof={p.proof} check={`${p.checkedBy}.`}
                  demo={p.links.demo} repo={p.links.repo} study={p.study ? projectHref(p) : undefined}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section id="skills" theme="mist" label="Skills">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Skills and about</p>
            <h2 className="h2 max-w-[14ch]">Who builds it.</h2>
            <p className="lead mt-5">
              I’m studying BS Artificial Intelligence at FAST-NUCES (2023–2027). I also founded Aghaaz, an agency where I
              lead the ads, web and AI side.
            </p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-accent">
              <Link href="/ml" className="hover:underline">Machine learning work →</Link>
              <Link href="/web" className="hover:underline">Web work →</Link>
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <dl className="divide-y divide-line border-y border-line">
              {skills.map(([t, b]) => (
                <div key={t} className="py-5">
                  <dt className="font-bold">{t}</dt>
                  <dd className="mt-1 text-muted">{b}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Section>
    </Shell>
  );
}
