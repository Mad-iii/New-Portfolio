import ScrollProgress from "../ScrollProgress";
import ThemeController from "../ThemeController";
import Cursor from "../Cursor";
import SideDots from "../SideDots";
import Palette from "../Palette";
import Nav, { type NavItem } from "../Nav";
import Contact from "../Contact";

const contactCopy = {
  eyebrow: "Get in touch",
  heading: "Questions about the work, or something to build?",
  lead: "I\u2019m open to AI/ML internships and automation projects. Email is fastest, or book 15 minutes.",
};

// Shared frame for every domain and case-study page.
export default function Shell({
  items, children, contact = contactCopy,
}: { items: NavItem[]; children: React.ReactNode; contact?: typeof contactCopy }) {
    return (
    <>
      <ThemeController />
      <Cursor />
      <ScrollProgress />
      <Nav items={items} />
      <SideDots />
      <Palette variant="domain" />
      <main>
        {children}
        <Contact text={contact} />
      </main>
    </>
  );
}
