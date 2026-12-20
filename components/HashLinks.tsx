"use client";
import { useEffect } from "react";
import { visibleById } from "@/lib/dom";

// A plain "#section" link scrolls to the first element with that id in the document. After navigating back,
// that can be a hidden copy of an earlier page, so nothing happens. This sends the jump to the visible one.
export default function HashLinks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href^='#']");
      const href = a?.getAttribute("href");
      if (!href || href.length < 2) return;
      let id = href.slice(1);
      try { id = decodeURIComponent(id); } catch {}
      const el = visibleById(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
