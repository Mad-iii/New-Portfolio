import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/study/Shell";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import Roll from "@/components/Roll";
import { webProjects, webAreas } from "@/lib/web";
import { site } from "@/lib/site";
import type { NavItem } from "@/components/Nav";

const title = "Web development | Mahd Sadiq";
const description =
  "Websites, booking and ticketing for real businesses. Built by me, delivered through Aghaaz.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

const items: NavItem[] = [
  { id: "home", label: "Home", icon: "home", href: "/" },
  { id: "projects", label: "Projects", icon: "demos" },
  { id: "areas", label: "What I build", icon: "services" },
];

const contactCopy = {
  eyebrow: "Book a call",
  heading: "Need a site, a booking flow or ticketing?",
  lead: "15 minutes. Tell me what the business does and how customers reach you today, and I will say what I would build and what it would take.",
};

export default function WebPage() {
  return (
    <Shell items={items} contact={contactCopy}>
      <Section id="top" theme="paper" label="Intro" className="pt-32! sm:pt-40!">
        <div className="wrap">
          <Reveal>
            <Link href="/" className="font-mono text-sm text-muted hover:text-accent">← All work</Link>
            <p className="eyebrow mt-6">04 · Businesses</p>
            <h1 className="max-w-[18ch] text-[clamp(2.6rem,7vw,5.6rem)] font-bold leading-[1.02] tracking-[-0.035em]">
              Websites, booking and ticketing for real businesses.
            </h1>
            <p className="lead mt-6 max-w-[40rem]">
              I build the site, the admin side and the checkout or booking flow, and I do the work myself.
              Delivered through Aghaaz, my agency.
            </p>
            <div className="mt-8">
              <Magnetic>
                <a
                  href={site.calUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group/roll inline-block rounded-[10px] bg-accent px-6 py-3.5 font-semibold text-accent-fg"
                >
                  <Roll>Book a 15-minute call</Roll>
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="projects" theme="mist" label="Projects">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Projects</p>
            <h2 className="h2 max-w-[16ch]">What I built, and what is in it.</h2>
            <p className="lead mt-4 max-w-[40rem]">
              Each card says what the project does and what it is built with. Usage figures are not shown unless the
              owner has shared them.
            </p>
          </Reveal>
          <div className="mt-12 space-y-5">
            {webProjects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.04}>
                <article className="grid gap-6 rounded-[20px] border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_auto]">
                  <div>
                    <p className="font-mono text-xs text-muted">{p.kind}</p>
                    <h3 className="mt-2 text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-tight tracking-[-0.02em]">
                      {p.title}
                    </h3>
                    <p className="mt-3 max-w-[40rem] text-muted">{p.summary}</p>
                    <p className="mt-4 font-mono text-xs text-muted">
                      built with: <span className="text-fg">{p.stack.join(" · ")}</span>
                    </p>
                    {(p.demo || p.repo) && (
                      <div className="mt-6 flex flex-wrap gap-3">
                        {p.demo && (
                          <a href={p.demo} target="_blank" rel="noreferrer" data-cursor="Open"
                             className="rounded-[10px] bg-accent px-5 py-3 font-semibold text-accent-fg">
                            Live site ↗
                          </a>
                        )}
                        {p.repo && (
                          <a href={p.repo} target="_blank" rel="noreferrer"
                             className="rounded-[10px] border border-line px-5 py-3 font-semibold transition hover:border-accent hover:text-accent">
                            Code ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="lg:w-56 lg:border-l lg:border-line lg:pl-6">
                    <b className="block text-3xl font-bold tracking-tight text-accent">{p.fact.value}</b>
                    <span className="text-sm text-muted">{p.fact.label}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section id="areas" theme="paper" label="What I build">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">What I build</p>
            <h2 className="h2 max-w-[18ch]">The same four jobs, again and again.</h2>
            <ul className="mt-8 grid max-w-[60rem] gap-3 text-[17px] sm:grid-cols-2">
              {webAreas.map((a) => (
                <li key={a.t} className="rounded-[16px] border border-line bg-surface p-5">
                  <b className="block">{a.t}</b>
                  <span className="mt-2 block text-[15px] text-muted">{a.b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>
    </Shell>
  );
}