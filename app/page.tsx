import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";
import ThemeController from "@/components/ThemeController";
import Cursor from "@/components/Cursor";
import Depth from "@/components/Depth";
import Proof from "@/components/Proof";
import Statement from "@/components/Statement";
import Contact from "@/components/Contact";
import Intro from "@/components/Intro";
import SideDots from "@/components/SideDots";
import Palette from "@/components/Palette";
import HubHero from "@/components/hub/HubHero";
import Domains from "@/components/hub/Domains";
import Method from "@/components/hub/Method";
import HubAbout from "@/components/hub/HubAbout";

const phrases = ["Machine learning", "LLM apps", "Automation", "Web", "CRM", "Checked by design"];

const contactCopy = {
  eyebrow: "Get in touch",
  heading: "Hiring, or got something to automate?",
  lead: "I\u2019m open to AI/ML internships and automation projects. Email is fastest, or book 15 minutes.",
};

export default function Home() {
  return (
    <>
      <Intro />
      <ThemeController />
      <Cursor />
      <ScrollProgress />
      <Nav variant="hub" />
      <SideDots />
      <Palette variant="hub" />
      <main>
        <HubHero />
        <Proof phrases={phrases} bold="Checked by design" />
        <Statement
          eyebrow="The standard"
          text="Anyone can show you a demo. I build the kind where every number has a source, every claim has a check and nothing ships without one."
        />
        <Domains />
        <Depth><Method /></Depth>
        <Depth><HubAbout /></Depth>
        <Contact text={contactCopy} />
      </main>
    </>
  );
}
