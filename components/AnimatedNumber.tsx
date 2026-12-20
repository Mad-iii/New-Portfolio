"use client";
import { useEffect } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { ease } from "@/lib/motion";

export default function AnimatedNumber({
  value, dec = 0, prefix = "", suffix = "", duration = 0.5,
}: { value: number; dec?: number; prefix?: string; suffix?: string; duration?: number }) {
  const mv = useMotionValue(value);
  const text = useTransform(
    mv,
    (v) => `${prefix}${v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })}${suffix}`
  );
  useEffect(() => {
    const c = animate(mv, value, { duration, ease });
    return () => c.stop();
  }, [mv, value, duration]);
  return <motion.span>{text}</motion.span>;
}
