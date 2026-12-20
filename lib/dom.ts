// Next keeps previously visited pages in the DOM, hidden, so back/forward is instant. Those hidden copies
// carry the same section ids and data attributes as the page on screen, so anything that looks sections up
// by id or attribute must ignore the hidden ones.
export const isVisible = (el: Element) => {
  const e = el as HTMLElement & { checkVisibility?: () => boolean };
  return typeof e.checkVisibility === "function" ? e.checkVisibility() : e.getClientRects().length > 0;
};

export const visible = <T extends Element>(selector: string) =>
  Array.from(document.querySelectorAll<T>(selector)).filter(isVisible);

export const visibleById = (id: string) =>
  visible<HTMLElement>(`[id="${id.replace(/["\\]/g, "\\$&")}"]`)[0] ?? null;
