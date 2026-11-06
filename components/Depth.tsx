"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// As the wrapped section leaves the top of the screen it recedes:
// it shrinks toward its bottom edge and dims, like moving back in Z.
export default function Depth({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["end end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  return (
    <motion.div ref={ref} style={{ scale, opacity, transformOrigin: "50% 100%" }}>
      {children}
    </motion.div>
  );
}