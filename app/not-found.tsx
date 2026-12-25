import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import { site } from "@/lib/site";

// Next sends this file with every page, so it stays a plain server component.
export const metadata: Metadata = { title: "Page not found | Mahd Sadiq" };

const checks = [
  { ok: true, text: "site is up" },
  { ok: true, text: "your link was received" },
  { ok: false, text: "page exists: no source found, rejected" },
];

const links = [
  { href: "/ai-automation", label: "AI and automation" },
  { href: "/ai", label: "LLM apps" },
  { href: "/ml", label: "Machine learning" },
  { href: "/web", label: "Web" },
];

export default function NotFound() {
  return (
    <main data-theme="ink" className="relative flex min-h-[100svh] flex-col bg-bg text-fg">
      <header className="wrap pt-6">
        <Link href="/" className="inline-flex items-center gap-3 font-semibold hover:text-accent">
          <Logo className="size-8" /> {site.name}
        </Link>
      </header>

      <div className="wrap my-auto grid items-center gap-10 py-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Error 404</p>
          <p aria-hidden className="notfound-num select-none text-[clamp(8rem,24vw,17rem)] font-extrabold leading-[0.85] tracking-[-0.06em]">
            <span>4</span><span className="notfound-zero">0</span><span>4</span>
          </p>
        </div>

        <div>
          <h1 className="text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.03em]">This page failed its check.</h1>
          <p className="lead mt-4">The link may be broken, or the address mistyped. Everything below does exist.</p>

          <div className="mt-6 rounded-2xl border border-line bg-surface p-5 font-mono text-sm">
            <p className="text-muted">verify.run()</p>
            <ul className="mt-3 space-y-2">
              {checks.map((c, i) => (
                <li key={c.text} className="notfound-check flex gap-3" style={{ animationDelay: `${0.3 + i * 0.45}s` }}>
                  <span aria-hidden className={c.ok ? "text-ok" : "text-bad"}>{c.ok ? "✓" : "✗"}</span>{c.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/" className="rounded-[10px] bg-accent px-5 py-3 font-semibold text-accent-fg">Back to home</Link>
            <a href={`mailto:${site.email}?subject=Broken%20link%20on%20your%20site`} className="rounded-[10px] border border-line px-5 py-3 font-semibold hover:border-accent">
              Tell me about it
            </a>
          </div>
          <nav aria-label="Pages" className="mt-7 flex flex-wrap gap-2 border-t border-line pt-6">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-full border border-line px-4 py-2.5 text-[15px] hover:border-accent hover:text-accent">{l.label}</Link>
            ))}
          </nav>
        </div>
      </div>
    </main>
  );
}
