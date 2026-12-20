"use client";
import { useEffect, useRef, useState } from "react";
import { visible } from "@/lib/dom";

type Dot = { id: string; label: string };

const GAP = 30; // px between dots

// Document-relative top from layout offsets. Unlike getBoundingClientRect this ignores transforms,
// so the Depth effect (which scales sections as they leave the screen) cannot skew the measurement.
const docTop = (el: HTMLElement) => {
  let y = 0;
  let e: HTMLElement | null = el;
  while (e) { y += e.offsetTop; e = e.offsetParent as HTMLElement | null; }
  return y;
};

// A vertical rail on the right: one dot per labelled section, a line that fills continuously as
// you scroll, dots that fill once passed, and the current section's name shown beside its dot.
export default function SideDots() {
  const [dots, setDots] = useState<Dot[]>([]);
  const [active, setActive] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let tops: number[] = [];
    let ids: Dot[] = [];
    let raf = 0;

    const measure = () => {
      const els = visible<HTMLElement>("section[id][data-label]");
      ids = els.map((e) => ({ id: e.id, label: e.dataset.label ?? e.id }));
      tops = els.map(docTop);
      setDots((prev) =>
        prev.length === ids.length && prev.every((d, i) => d.id === ids[i].id) ? prev : ids
      );
    };

    const update = () => {
      raf = 0;
      const n = tops.length;
      if (n === 0) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const y = window.scrollY + window.innerHeight * 0.4; // reading line, 40% down the screen
      // The last section is reached when the page bottoms out, so the rail always ends full.
      const atEnd = window.scrollY >= maxScroll - 4;
      let i = 0;
      for (let k = 0; k < n; k++) if (y >= tops[k]) i = k;
      const end = i + 1 < n ? tops[i + 1] : doc.scrollHeight;
      const frac = Math.min(1, Math.max(0, (y - tops[i]) / Math.max(1, end - tops[i])));
      const pos = atEnd ? n - 1 : n > 1 ? Math.min(n - 1, i + (i === n - 1 ? 0 : frac)) : 0;
      const cur = atEnd ? n - 1 : i;
      if (fillRef.current) fillRef.current.style.transform = `translateX(-50%) scaleY(${n > 1 ? Math.min(1, pos / (n - 1)) : 0})`;
      setActive((a) => (a === cur ? a : cur));
      setShowTop(window.scrollY > 800);
    };

    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    const remeasure = () => { measure(); schedule(); };

    remeasure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", remeasure);
    window.addEventListener("pageshow", remeasure);
    // Layout can shift after fonts, images and reveals settle, so re-measure a few times.
    const timers = [400, 1200, 3000].map((t) => window.setTimeout(remeasure, t));
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("pageshow", remeasure);
      timers.forEach(clearTimeout);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const track = "color-mix(in srgb, var(--fg) 22%, transparent)";
  const height = Math.max(0, dots.length - 1) * GAP;

  return (
    <>
      <nav aria-label="Sections" className="fixed right-5 top-1/2 z-[var(--z-nav)] hidden -translate-y-1/2 lg:block">
        <div className="relative w-3" style={{ height }}>
          <div aria-hidden className="absolute left-1/2 top-0 w-px -translate-x-1/2" style={{ height, background: track }} />
          <div
            ref={fillRef}
            aria-hidden
            className="absolute left-1/2 top-0 w-0.5 origin-top rounded-full bg-accent will-change-transform"
            style={{ height, transform: "translateX(-50%) scaleY(0)" }}
          />
          {dots.map((d, i) => {
            const passed = i < active;
            const current = i === active;
            return (
              <a
                key={d.id}
                href={`#${d.id}`}
                aria-label={d.label}
                aria-current={current ? "true" : undefined}
                className="group absolute left-1/2 flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                style={{ top: i * GAP }}
              >
                <span
                  className="block rounded-full transition-[transform,background-color,border-color,box-shadow] duration-200"
                  style={{
                    width: 12,
                    height: 12,
                    transform: `scale(${current ? 1 : 0.667})`,
                    background: passed || current ? "var(--accent)" : "var(--bg)",
                    border: `2px solid ${passed || current ? "var(--accent)" : track}`,
                    boxShadow: current ? "0 0 0 4px color-mix(in srgb, var(--accent) 22%, transparent)" : "none",
                  }}
                />
                <span
                  className={`pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-fg px-2 py-0.5 text-xs font-medium text-bg transition ${
                    current ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {d.label}
                </span>
              </a>
            );
          })}
        </div>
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
