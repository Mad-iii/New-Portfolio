"use client";
import { useEffect, useRef } from "react";

// Outlined text that fills with the accent colour, left to right, as you scroll.
// It starts when the text first enters the screen and is fully filled when the page bottoms out,
// so it is always complete at the very end whatever the screen size.
//
// The outline is drawn by an SVG filter (grow the glyphs, subtract the glyphs) instead of
// -webkit-text-stroke. Text stroke outlines every overlapping contour of a variable font separately,
// which left stray lines inside letters like M and a. The filter works on the merged shape.
export default function ScrollFillText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const start = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.9; // just entering
      const p = maxScroll <= start ? 1 : (window.scrollY - start) / (maxScroll - start);
      el.style.setProperty("--fill", String(Math.min(1, Math.max(0, p))));
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const t = window.setTimeout(schedule, 800);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      clearTimeout(t);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <svg width="0" height="0" aria-hidden focusable="false" style={{ position: "absolute" }}>
        <filter id="scroll-fill-outline" x="-3%" y="-8%" width="106%" height="116%" colorInterpolationFilters="sRGB">
          <feMorphology in="SourceGraphic" operator="dilate" radius="1.25" result="grown" />
          <feComposite in="grown" in2="SourceAlpha" operator="out" />
        </filter>
      </svg>
      <p ref={ref} aria-hidden className={`scroll-fill ${className}`}>
        <span className="scroll-fill__line">{children}</span>
        <span className="scroll-fill__fill">{children}</span>
      </p>
    </>
  );
}