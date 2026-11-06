"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState("idle"); // "idle" | "link" | custom label
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 38, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 38, mass: 0.4 });
  const tx = useSpring(x, { stiffness: 120, damping: 20, mass: 0.8 });
  const ty = useSpring(y, { stiffness: 120, damping: 20, mass: 0.8 });

  useEffect(() => {
    // Only on devices with a real mouse
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor],a,button");
      setMode(!el ? "idle" : el.dataset.cursor ?? "link");
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  if (!enabled) return null;

  const label = mode !== "idle" && mode !== "link" ? mode : "";
  const size = mode === "idle" ? 0 : mode === "link" ? 48 : 88;

    return (
    <>
      <motion.div
        aria-hidden
        style={{ x: tx, y: ty, zIndex: 79 }}
        className="pointer-events-none fixed left-0 top-0 mix-blend-difference"
      >
        <motion.div
          animate={{ opacity: mode === "idle" ? 1 : 0 }}
          className="h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70"
        />
      </motion.div>

      <motion.div
        aria-hidden
        style={{ x: sx, y: sy, zIndex: 80 }}
        className="pointer-events-none fixed left-0 top-0 mix-blend-difference"
      >
        <motion.div
          animate={{ width: size, height: size }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xs font-medium text-black"
        >
          {label}
        </motion.div>
      </motion.div>
    </>
  );
}