"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Section from "./Section";

const defaultText =
  "Most agencies lose their best hours to reports nobody reads and leads nobody answers. I build the systems that give those hours back.";

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

export default function Statement({ text = defaultText, eyebrow = "The problem", label = "Problem" }: { text?: string; eyebrow?: string; label?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");

  return (
    <Section theme="navy" id="statement" label={label}>
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <p
          ref={ref}
          className="max-w-[25ch] text-[clamp(1.9rem,5vw,4.2rem)] font-[650] leading-[1.1] tracking-[-0.03em]"
        >
          {words.map((w, i) => (
            <Word key={i} word={w} range={[i / words.length, (i + 1) / words.length]} progress={scrollYProgress} />
          ))}
        </p>
      </div>
    </Section>
  );
}