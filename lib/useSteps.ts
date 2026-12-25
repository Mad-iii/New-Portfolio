import { useEffect, useRef, useState } from "react";
import { useMotionValue, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useMedia } from "./useMedia";

// Must match the `roomy` variant in globals.css.
export const ROOMY = "(min-width: 64rem) and (min-height: 34rem)";

// A step-by-step walkthrough. On roomy screens scrolling moves through the steps. On phones the panel would not
// fit on one screen, so it sits in the normal page flow and the step buttons change it directly.
export function useSteps(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const roomy = useMedia(ROOMY);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const target = useMotionValue(1 / count);
  const bar = useSpring(target, { stiffness: 120, damping: 30 });

  const fromScroll = (v: number) => {
    target.set(v);
    setActive(Math.min(count - 1, Math.max(0, Math.floor(v * count))));
  };
  useMotionValueEvent(scrollYProgress, "change", (v) => { if (roomy) fromScroll(v); });
  useEffect(() => {
    if (!roomy) target.set((active + 1) / count);
  }, [roomy, active, count, target]);

  function go(i: number) {
    const el = ref.current;
    if (!roomy || !el) { setActive(i); return; }
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((el.offsetHeight - window.innerHeight) * (i + 0.5)) / count, behavior: "smooth" });
  }
  return { ref, active, go, bar };
}
