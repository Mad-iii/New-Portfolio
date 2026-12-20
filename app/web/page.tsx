import type { Metadata } from "next";
import Shell from "@/components/study/Shell";
import Intro from "@/components/Intro";
import Depth from "@/components/Depth";
import Statement from "@/components/Statement";
import Ticker from "@/components/Ticker";
import Section from "@/components/Section";
import WebHero from "@/components/web/WebHero";
import Matcher from "@/components/web/Matcher";
import TicketJourney from "@/components/web/TicketJourney";
import WebProjects from "@/components/web/WebProjects";
import WebProcess from "@/components/web/WebProcess";
import { webProjects } from "@/lib/web";
import { site } from "@/lib/site";
import type { NavItem } from "@/components/Nav";

const title = "Web development | Mahd Sadiq";
const description =
  "Websites, booking and ticketing for real businesses. Built by me, delivered through Aghaaz.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

const items: NavItem[] = [
  { id: "home", label: "Home", icon: "home", href: "/" },
  { id: "match", label: "What you need", icon: "demos" },
  { id: "journey", label: "Ticket journey", icon: "process" },
  { id: "projects", label: "Projects", icon: "cases" },
];

const contactCopy = {
  eyebrow: "Book a call",
  heading: "Need a site, a booking flow or ticketing?",
  lead: "15 minutes. Tell me what the business does and how customers reach you today, and I will say what I would build and what it would take.",
};

const ticker = [
  "Ticketing and QR codes", "Ordering through WhatsApp", "Budget-aware builders", "Accounts and reviews",
  "Service sites with booking forms", "Admin portals", "React · Next.js · TypeScript", "Express · Supabase · Firebase · MongoDB",
];

export default function WebPage() {
  return (
    <>
      <Intro />
      <Shell items={items} contact={contactCopy}>
        <WebHero projects={webProjects} calUrl={site.calUrl} />
        <Section theme="paper" pad={false}><Ticker items={ticker} /></Section>
        <Statement
          eyebrow="The idea"
          label="Idea"
          text="A website should do the job the business does by hand: take the booking, the order or the ticket."
        />
        <Matcher projects={webProjects} />
        <TicketJourney />
        <Depth><WebProjects projects={webProjects} /></Depth>
        <WebProcess />
      </Shell>
    </>
  );
}
