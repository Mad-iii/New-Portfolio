"use client";
import { Fragment } from "react";
import { motion } from "framer-motion";
import { dur, ease } from "@/lib/motion";

// Word-by-word masked reveal, like the Automation hero. "\n" breaks a line; words in `accent` are highlighted.
export default function Headline({
  text, accent = [], delay = 0.9, className = "",
}: { text: string; accent?: string[]; delay?: number; className?: string }) {
  const lines = text.split("\n");
  const norm = (w: string) => w.replace(/[.,!?]/g, "").toLowerCase();
  return (
    <motion.h1
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
      className={className}
    >
      {lines.map((line, li) => (
        <Fragment key={li}>
          {line.split(" ").map((w, wi) => (
            <span key={wi} className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom">
              <motion.span
                className={`inline-block ${accent.includes(norm(w)) ? "text-accent" : ""}`}
                variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { duration: dur.hero, ease } } }}
              >
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
          {li < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </motion.h1>
  );
}
