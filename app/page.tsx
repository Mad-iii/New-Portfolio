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
import Services from "@/components/Services";
import Process from "@/components/Process";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Intro from "@/components/Intro";
import SideDots from "@/components/SideDots";
import Palette from "@/components/Palette";
export default function Page() {
  return (
    <>
      <Intro />
      <ThemeController />
      <Cursor />
      <ScrollProgress />
      <Nav />
      <SideDots />
      <Palette />
      <main>
        <Hero />
        <Proof />
        <Statement />
        <Demos />
        <Trust />
        <CaseStudies />
        <Depth><Services /></Depth>
        <Process />
        <Depth><About /></Depth>
        <Contact />
      </main>
    </>
  );
}