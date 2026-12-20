"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import Section from "../Section";
import { ease } from "@/lib/motion";

// Values are from the breast-cancer case study. The log layout is illustrative.
const stages = [
  {
    title: "Data",
    body: "The dataset file is pinned by content hash with DVC, and the split uses a fixed seed, so any run can be tied to exact data.",
    lines: ["$ dvc pull", "✓ dataset pinned by content hash", "539 rows · 30 features", "200 malignant · 339 benign", "split 80/20, fixed seed", "→ 431 train · 108 test (40 malignant)"],
  },
  {
    title: "Select",
    body: "Two candidates are compared by cross-validated malignant recall on the training set. The test set is not used to choose.",
    lines: ["candidates: logistic regression, random forest", "5-fold CV, metric = malignant recall", "logistic regression   96.3%", "random forest         92.5%", "✓ selected: logistic regression", "test set untouched"],
  },
  {
    title: "Threshold",
    body: "The cut-off comes from out-of-fold predictions on the training set: the most precise one that still reaches 98% recall.",
    lines: ["out-of-fold predictions, training set", "target recall ≥ 98%, maximise precision", "→ threshold = 0.2346", "stored in the model card", "override: DECISION_THRESHOLD=0.5"],
  },
  {
    title: "Gate",
    body: "Training exits with an error if the selected model's test recall at that cut-off is below 0.95, so a weak model cannot be packaged.",
    lines: ["gate: test recall ≥ 0.95", "test recall = 39 / 40 = 0.975", "✓ gate passed, model card written", "✗ below 0.95 → exit 1, nothing ships"],
  },
  {
    title: "Serve",
    body: "FastAPI validates every input and refuses to start if the model's features do not match its schema. CI retrains and compares metrics.",
    lines: ["POST /predict → label, probability, threshold, version", "inputs: 30 finite, non-negative numbers", "✓ refuses to start on schema mismatch", "GET /model/info → stored test metrics", "CI: 18 tests · retrain · compare · docker smoke test"],
  },
];

const tone = (l: string) =>
  l.startsWith("✓") ? "text-[#4ade9a]" : l.startsWith("✗") ? "text-[#ffb454]" : l.startsWith("→") || l.startsWith("$") ? "text-[#8fb4ff]" : "text-[#e8eefc]";

export default function PipelineScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setActive(Math.min(stages.length - 1, Math.max(0, Math.floor(v * stages.length))))
  );
  const stage = stages[active];

  function jump(i: number) {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((el.offsetHeight - window.innerHeight) * (i + 0.5)) / stages.length, behavior: "smooth" });
  }

  return (
    <Section id="pipeline" theme="navy" label="Pipeline" pad={false}>
      <div ref={ref} className="relative" style={{ height: `${stages.length * 80 + 60}vh` }}>
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden pt-12">
          <div className="wrap grid w-full items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Scroll · From data to a served model</p>
              <h2 className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-[1.05] tracking-[-0.03em]">
                What happens before a model is allowed to ship.
              </h2>
              <div className="my-5 flex gap-1.5">
                {stages.map((s, i) => (
                  <button
                    key={s.title}
                    onClick={() => jump(i)}
                    className={`h-9 flex-1 rounded-lg border text-xs ${i === active ? "border-accent bg-accent font-semibold text-accent-fg" : "border-line text-muted"}`}
                  >
                    {s.title}
                  </button>
                ))}
              </div>
              <p className="font-mono text-[13px] text-accent">Step {active + 1} of {stages.length} · {stage.title}</p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={active}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease }}
                  className="mb-3 mt-2 min-h-[7rem] text-muted"
                >
                  {stage.body}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-[14px] border border-line bg-[#050a15] text-[#e8eefc]">
                <div className="flex items-center gap-1.5 border-b border-white/15 px-4 py-3 text-xs text-[#98a4bd]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-2 font-mono">breast-cancer-triage · numbers from the repo</span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.ul
                    key={active}
                    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease }}
                    className="min-h-[15rem] space-y-1 p-5 font-mono text-[12px] leading-[1.95] sm:text-[13px]"
                  >
                    {stage.lines.map((l, i) => (
                      <motion.li
                        key={l}
                        initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.12, duration: 0.3 }}
                        className={`whitespace-pre-wrap ${tone(l)}`}
                      >
                        {l}
                      </motion.li>
                    ))}
                  </motion.ul>
                </AnimatePresence>
                <div className="h-[3px] bg-white/15">
                  <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-accent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
