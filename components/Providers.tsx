"use client";
import { MotionConfig } from "framer-motion";

export default function Providers({ children }: { children: React.ReactNode }) {
  // Respects the OS "reduce motion" setting for transform animations
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}