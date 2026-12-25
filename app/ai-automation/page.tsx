import type { Metadata } from "next";
import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";
import ThemeController from "@/components/ThemeController";
import Cursor from "@/components/Cursor";
import Depth from "@/components/Depth";
import Hero from "@/components/Hero";
import Proof from "@/components/Proof";
import Statement from "@/components/Statement";
import Demos from "@/components/Demos";
import Trust from "@/components/Trust";
import CaseStudies from "@/components/CaseStudies";
import AiApps from "@/components/AiApps";
import Services from "@/components/Services";
import Process from "@/components/Process";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Intro from "@/components/Intro";
import SideDots from "@/components/SideDots";
import Palette from "@/components/Palette";

const title = "AI and automation | Mahd Sadiq";
const description =
  "Lead follow-up, client reporting, chatbots, agents and voice. Projects by Mahd Sadiq, with interactive demos and code.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

const phrases = ["Lead follow-up", "Client reporting", "Verified AI", "Chatbots", "Agents", "Voice"];

const contact = {
  eyebrow: "Get in touch",
  heading: "Need someone to build this?",
  lead: "I\u2019m open to roles, internships and project work in AI and automation. Email is fastest, or book 15 minutes.",
};

export default function AiAutomation() {
  return (
    <>
      <Intro />
      <ThemeController />
      <Cursor />
      <ScrollProgress />
      <Nav variant="automation" />
      <SideDots />
      <Palette variant="automation" />
      <main>
        <Hero />
        <Proof phrases={phrases} />
        <Statement />
        <Demos />
        <Trust />
        <CaseStudies />
        <AiApps />
        <Depth><Services /></Depth>
        <Process />
        <Depth><About /></Depth>
        <Contact text={contact} />
      </main>
    </>
  );
}
