"use client";
import { visibleById } from "@/lib/dom";
import { useMedia } from "@/lib/useMedia";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue,
} from "framer-motion";

// Flip this one word to "bottom" if you'd rather have the dock at the bottom of the screen.
const AT: "top" | "bottom" = "top";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const icons: Record<string, ReactNode> = {
  back: (
    <g {...stroke}>
      <path d="M19 12H5" /><path d="M11 6l-6 6 6 6" />
    </g>
  ),
  home: (
    <g {...stroke}>
      <path d="M4 11l8-7 8 7" /><path d="M6 10v10h12V10" /><path d="M10 20v-6h4v6" />
    </g>
  ),
  demos: (
    <g {...stroke}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />
    </g>
  ),
  cases: (
    <g {...stroke}>
      <path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5" /><path d="M10 13h6M10 17h6" />
    </g>
  ),
  services: (
    <g {...stroke}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
      <path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" />
    </g>
  ),
  process: (
    <g {...stroke}>
      <circle cx="6" cy="18" r="2.2" /><circle cx="18" cy="6" r="2.2" />
      <path d="M8.2 18H14a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h5.8" />
    </g>
  ),
  about: (
    <g {...stroke}>
      <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
    </g>
  ),
  search: (
    <g {...stroke}>
      <circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" />
    </g>
  ),
  contact: (
    <g {...stroke}>
      <rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" />
    </g>
  ),
};

export type NavItem = { id: string; label: string; icon: string; href?: string; cta?: boolean; action?: boolean; desktopOnly?: boolean };

const automationSections: NavItem[] = [
  { id: "home", label: "Home", icon: "home", href: "/" },
  { id: "demos", label: "Work", icon: "demos" },
  { id: "cases", label: "Case Studies", icon: "cases" },
  { id: "ai", label: "AI apps", icon: "services" },
  { id: "process", label: "Process", icon: "process" },
  { id: "about", label: "About", icon: "about" },
];
const hubSections: NavItem[] = [
  { id: "overview", label: "AI and automation", icon: "services", href: "/ai-automation" },
  { id: "work", label: "Work", icon: "demos" },
  { id: "method", label: "Method", icon: "process" },
  { id: "about", label: "About", icon: "about" },
];
const extras: NavItem[] = [
  { id: "palette", label: "Search  ⌘K", icon: "search", action: true, desktopOnly: true },
  { id: "contact", label: "Book a call", icon: "contact", cta: true },
];

function Tile({
  item, mouseX, active,
}: { item: NavItem; mouseX: MotionValue<number>; active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const mouse = useMedia("(hover: hover) and (pointer: fine)");

  const distance = useTransform(mouseX, (v) => {
    const b = ref.current?.getBoundingClientRect();
    return b ? v - (b.left + b.width / 2) : 9999;
  });
  const target = useTransform(distance, [-130, 0, 130], [44, 68, 44]);
  const width = useSpring(target, { mass: 0.12, stiffness: 190, damping: 15 });

  const face = `flex h-full w-full items-center justify-center rounded-[24%] border shadow-lg ${
    item.cta ? "border-transparent bg-accent text-accent-fg" : "border-line bg-surface text-accent"
  }`;
  const glyph = (
    <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" aria-hidden>{icons[item.icon]}</svg>
  );

  return (
    <motion.div
      ref={ref}
      style={mouse ? { width } : undefined}
      onPointerEnter={(e) => setHover(e.pointerType === "mouse")}
      onPointerLeave={() => setHover(false)}
      className={`relative aspect-square w-[clamp(32px,10.6vw,44px)] ${item.desktopOnly ? "hidden sm:block" : ""}`}
    >
      {item.action ? (
        <button
          aria-label={item.label}
          onClick={() => window.dispatchEvent(new Event("open-palette"))}
          className={face}
        >
          {glyph}
        </button>
      ) : (
        item.href ? (
          <Link href={item.href} aria-label={item.label} className={face}>{glyph}</Link>
        ) : (
          <a href={`#${item.id}`} aria-label={item.label} className={face}>{glyph}</a>
        )
      )}

      <AnimatePresence>
        {hover && (
          <motion.span
            initial={{ opacity: 0, y: AT === "top" ? -6 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: AT === "top" ? -6 : 6 }}
            transition={{ duration: 0.15 }}
            className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-bg/85 px-2.5 py-1 text-xs text-fg shadow-lg backdrop-blur-xl ${
              AT === "top" ? "top-full mt-3" : "bottom-full mb-3"
            }`}
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>

      <span
        aria-hidden
        className={`absolute left-1/2 h-1 w-1 -translate-x-1/2 rounded-full transition-colors ${
          AT === "top" ? "-bottom-2" : "-bottom-2"
        } ${active ? "bg-fg" : "bg-transparent"}`}
      />
    </motion.div>
  );
}

export default function Nav({ variant = "automation", items }: { variant?: "hub" | "automation"; items?: NavItem[] }) {
  const sections = items ?? (variant === "hub" ? hubSections : automationSections);
  const mouseX = useMotionValue(Infinity);
  const [active, setActive] = useState("");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    [...sections, ...extras].forEach(({ id }) => {
      const el = visibleById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [sections]);

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 z-[var(--z-nav)] flex justify-center px-2 ${
        AT === "top" ? "top-3 items-start" : "bottom-3 items-end"
      }`}
    >
      <nav
        aria-label="Primary"
        onPointerMove={(e) => { if (e.pointerType === "mouse") mouseX.set(e.clientX); }}
        onPointerLeave={() => mouseX.set(Infinity)}
        className={`pointer-events-auto flex gap-1.5 rounded-[1.6rem] border border-line bg-bg/60 px-2.5 shadow-2xl backdrop-blur-2xl backdrop-saturate-150 sm:gap-2 ${
          AT === "top" ? "items-start pb-3.5 pt-2.5" : "items-end pb-3 pt-2.5"
        }`}
      >
        {sections.map((it) => (
          <Tile key={it.id} item={it} mouseX={mouseX} active={active === it.id} />
        ))}

        <span aria-hidden className="mx-0.5 h-9 w-px self-center bg-line" />

        {extras.map((it) => (
          <Tile key={it.id} item={it} mouseX={mouseX} active={active === it.id} />
        ))}
      </nav>
    </div>
  );
}