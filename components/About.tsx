"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "./Section";
import Reveal from "./Reveal";
import { ease } from "@/lib/motion";
import { faqs, profile, stack } from "@/lib/automation";

export default function About() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="about" theme="paper" label="About">
      <div className="wrap grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="h2">Agency owner and engineer, on your side of the table.</h2>
        </Reveal>

        <div>
          <Reveal>
            <p className="lead">
              I am {profile.name}, a final-year BSAI student and the founder of {profile.studio}, a digital agency covering web, design, video, ads and AI automation.
              I know what agencies sell, what clients ask for and where margins disappear.
            </p>
            <p className="lead mt-4">
              I build the automation behind it: reporting, lead follow-up and creative pipelines, designed to be
              accurate first and impressive second.
            </p>
          </Reveal>

          <ul className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-2.5">
            {stack.map((s) => (
              <li
                key={s.name}
                tabIndex={0}
                className="group relative rounded-[10px] border border-line bg-surface px-4 py-3 text-[15px] outline-none transition hover:border-accent focus:border-accent"
              >
                {s.name}
                <small className="block text-muted fine:pointer-events-none fine:absolute fine:bottom-[calc(100%+6px)] fine:left-0 fine:z-[var(--z-sticky)] fine:whitespace-nowrap fine:rounded-md fine:bg-fg fine:px-2.5 fine:py-1 fine:text-bg fine:opacity-0 fine:transition fine:group-hover:opacity-100 fine:group-focus:opacity-100">
                  {s.note}
                </small>
              </li>
            ))}
          </ul>

          <div className="mt-12 divide-y divide-line border-y border-line">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-xl font-semibold"
                  >
                    {f.q}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.35, ease }}
                      className="text-2xl text-accent"
                    >
                      +
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease }} className="overflow-hidden"
                      >
                        <p className="max-w-[34rem] pb-5 text-muted">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}