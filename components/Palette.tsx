"use client";
import { visibleById } from "@/lib/dom";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { links, profile } from "@/lib/automation";
import { site } from "@/lib/site";
import { domains } from "@/lib/domains";

type Action = { l: string; k: string; f: () => void };
const go = (id: string) => () => visibleById(id)?.scrollIntoView();

const automationActions: Action[] = [
  { l: "Work", k: "Go to", f: go("demos") },
  { l: "Lead follow-up", k: "Go to", f: go("lead") },
  { l: "Accuracy and savings calculator", k: "Go to", f: go("trust") },
  { l: "Case studies", k: "Go to", f: go("cases") },
  { l: "AI apps", k: "Go to", f: go("ai") },
  { l: "Services", k: "Go to", f: go("services") },
  { l: "Process", k: "Go to", f: go("process") },
  { l: "About and FAQ", k: "Go to", f: go("about") },
  { l: "Contact", k: "Go to", f: go("contact") },
  { l: "Book a 15-minute call", k: "Action", f: () => window.open(profile.calUrl) },
  { l: "Ad-creative demo", k: "Open", f: () => window.open(links.creativeDemo) },
  { l: "Copy email", k: "Action", f: () => { navigator.clipboard?.writeText(profile.email).catch(() => {}); } },
  { l: "Back to top", k: "Action", f: () => window.scrollTo({ top: 0 }) },
];

const common = (push: (href: string) => void): Action[] => [
  { l: "AI and automation", k: "Open", f: () => push("/ai-automation") },
  ...domains
    .filter((d) => d.status === "live")
    .map((d) => ({ l: d.title, k: "Open", f: () => push(`/${d.slug}`) })),
  { l: "GitHub", k: "Open", f: () => window.open(site.github) },
  { l: "LinkedIn", k: "Open", f: () => window.open(site.linkedin) },
  { l: "Aghaaz", k: "Open", f: () => window.open(site.aghaazUrl) },
  { l: "Book a 15-minute call", k: "Action", f: () => window.open(site.calUrl) },
  { l: "Copy email", k: "Action", f: () => { navigator.clipboard?.writeText(site.email).catch(() => {}); } },
  { l: "Back to top", k: "Action", f: () => window.scrollTo({ top: 0 }) },
];

const hubActions = (push: (href: string) => void): Action[] => [
  { l: "Work", k: "Go to", f: go("work") },
  { l: "Method", k: "Go to", f: go("method") },
  { l: "About", k: "Go to", f: go("about") },
  { l: "Contact", k: "Go to", f: go("contact") },
  ...common(push),
];

const domainActions = (push: (href: string) => void): Action[] => [
  { l: "Home", k: "Open", f: () => push("/") },
  { l: "Contact", k: "Go to", f: go("contact") },
  ...common(push),
];

export default function Palette({ variant = "automation" }: { variant?: "hub" | "automation" | "domain" }) {
  const router = useRouter();
  const push = (h: string) => router.push(h);
  const actions =
    variant === "hub"
      ? hubActions(push)
      : variant === "domain"
        ? domainActions(push)
        : [{ l: "Home", k: "Open", f: () => push("/") }, ...automationActions];
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const list = actions.filter((a) => a.l.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const open = () => { setQ(""); setSel(0); ref.current?.showModal(); };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (ref.current?.open) ref.current.close(); else open();
      }
    };
    window.addEventListener("open-palette", open);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("open-palette", open); window.removeEventListener("keydown", onKey); };
  }, []);

  const run = (a: Action) => { ref.current?.close(); a.f(); };

  return (
    <dialog
      ref={ref}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="mx-auto mt-[12vh] w-[min(34rem,calc(100%-1.5rem))] rounded-[18px] border border-line bg-bg p-0 text-fg backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <input
        value={q}
        onChange={(e) => { setQ(e.target.value); setSel(0); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => (s + 1) % Math.max(1, list.length)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => (s - 1 + list.length) % Math.max(1, list.length)); }
          else if (e.key === "Enter" && list[sel]) run(list[sel]);
        }}
        placeholder="Jump to a section or run an action…"
        aria-label="Command menu"
        className="w-full border-b border-line bg-transparent px-5 py-4 text-lg outline-none"
      />
      <ul className="max-h-80 overflow-auto p-2">
        {list.length === 0 && <li className="px-3.5 py-2.5 text-muted">No matches</li>}
        {list.map((a, i) => (
          <li
            key={a.l}
            onClick={() => run(a)}
            className={`flex cursor-pointer justify-between rounded-lg px-3.5 py-2.5 ${i === sel ? "bg-accent text-accent-fg" : ""}`}
          >
            {a.l}<small className="opacity-70">{a.k}</small>
          </li>
        ))}
      </ul>
    </dialog>
  );
}