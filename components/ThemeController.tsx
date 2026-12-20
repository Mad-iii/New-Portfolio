"use client";
import { useEffect } from "react";
import { visible } from "@/lib/dom";

const colors: Record<string, string> = {
  paper: "#f4f5f7", navy: "#0a1f44", mist: "#e4eaf6", ink: "#070d1a",
};

export default function ThemeController() {
  useEffect(() => {
    let raf = 0;

    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }

    const pick = () => {
      raf = 0;
      const sections = visible<HTMLElement>("[data-section-theme]");
      const line = window.innerHeight * 0.5;
      let current = sections[0];
      for (const el of sections) {
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) { current = el; break; }
      }
      const t = current?.dataset.sectionTheme;
      if (t && document.body.dataset.theme !== t) {
        document.body.dataset.theme = t;
        if (meta && colors[t]) meta.content = colors[t];
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(pick); };

    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}