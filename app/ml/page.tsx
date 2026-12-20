import type { Metadata } from "next";
import Shell from "@/components/study/Shell";
import Intro from "@/components/Intro";
import Depth from "@/components/Depth";
import Statement from "@/components/Statement";
import Ticker from "@/components/Ticker";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import MlHero from "@/components/ml/MlHero";
import Threshold from "@/components/ml/Threshold";
import Intervals from "@/components/ml/Intervals";
import IntervalCalc from "@/components/ml/IntervalCalc";
import PipelineScroll from "@/components/ml/PipelineScroll";
import MlProjects from "@/components/ml/MlProjects";
import Reproduce from "@/components/ml/Reproduce";
import { domains } from "@/lib/domains";
import { projectsIn } from "@/lib/projects";
import type { NavItem } from "@/components/Nav";

const d = domains.find((x) => x.slug === "ml")!;
const title = `${d.title} | Mahd Sadiq`;

export const metadata: Metadata = {
  title,
  description: d.pitch,
  openGraph: { title, description: d.pitch, type: "website" },
};

const items: NavItem[] = [
  { id: "home", label: "Home", icon: "home", href: "/" },
  { id: "threshold", label: "Try it", icon: "demos" },
  { id: "pipeline", label: "Pipeline", icon: "process" },
  { id: "projects", label: "Projects", icon: "cases" },
];

const facts = [
  "97.5% malignant recall, held-out test set",
  "0.676 macro F1, with a 95% interval",
  "0.998 ROC AUC on 143 test rows",
  "33 s to 18 s per training run, same scores",
  "About 6x faster per frame",
  "25 tests on the market model",
  "Baseline first · held-out test · a gate that fails · an API",
];

export default function MlPage() {
  const list = projectsIn("ml");
  return (
    <>
      <Intro />
      <Shell items={items}>
        <MlHero />
        <Section theme="ink" pad={false}><Ticker items={facts} /></Section>
        <Statement
          eyebrow="The standard"
          text="A model that scores well is not a model you can trust. I report the baseline, the interval and what the numbers do not show."
        />
        <Threshold />
        <Intervals />
        <IntervalCalc />
        <PipelineScroll />
        <Depth><MlProjects projects={list} /></Depth>
        <Reproduce projects={list} />
      </Shell>
    </>
  );
}
