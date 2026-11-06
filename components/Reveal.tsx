"use client";
import { motion } from "framer-motion";
import { dur, ease } from "@/lib/motion";

export default function Reveal({
  children, delay = 0, y = 24, className = "",
}: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: dur.base, ease, delay }}
    >
      {children}
    </motion.div>
  );
}