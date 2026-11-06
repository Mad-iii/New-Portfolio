"use client";
import { useEffect, useState } from "react";

type Dot = { id: string; label: string };

export default function SideDots() {
  const [dots, setDots] = useState<Dot[]>([]);
  const [active, setActive] = useState("");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("section[id][data-label]"));
    setDots(els.map((e) => ({ id: e.id, label: e.dataset.label ?? e.id })));
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    els.forEach((e) => obs.observe(e));
    const onScroll = () => setShowTop(window.scrollY > 800);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { obs.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <>
      <nav aria-label="Sections" className="fixed right-4 top-1/2 z-[var(--z-nav)] hidden -translate-y-1/2 flex-col gap-3 lg:flex">
        {dots.map((d) => (
          <a
            key={d.id}
            href={`#${d.id}`}
            aria-label={d.label}
            className={`group relative h-2.5 w-2.5 rounded-full transition ${active === d.id ? "scale-150 bg-accent" : "bg-line"}`}
          >
            <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-fg px-2 py-0.5 text-xs text-bg opacity-0 transition group-hover:opacity-100">
              {d.label}
            </span>
          </a>
        ))}
      </nav>
      <button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-4 right-4 z-[var(--z-nav)] h-[42px] w-[42px] rounded-[10px] border border-line bg-surface transition ${
          showTop ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        ↑
      </button>
    </>
  );
}