// One entry per area of work. To add a domain: add a slug here, add projects in projects.ts.
// status "live" = has its own page and the card links to it. Anything else shows as not yet built.
export type DomainSlug = "automation" | "ml" | "ai" | "web" | "crm";

export type Domain = {
  slug: DomainSlug;
  index: string;
  title: string;
  pitch: string;
  audience: string;
  theme: "paper" | "navy" | "mist" | "ink";
  cardTheme?: "azure"; // hub card colour, when it should differ from the page theme
  status: "live" | "soon";
};

export const domains: Domain[] = [
  {
    slug: "automation",
    index: "01",
    title: "Automation",
    pitch: "Client reporting, lead follow-up and ad-creative pipelines where code does the maths and a check approves the output.",
    audience: "Agencies",
    theme: "navy",
    status: "live",
  },
  {
    slug: "ai",
    index: "02",
    title: "LLM apps",
    pitch: "Retrieval, agents and assistants whose answers cite their source.",
    audience: "Teams building with LLMs",
    theme: "mist",
    status: "live",
  },
  {
    slug: "ml",
    index: "03",
    title: "Machine learning",
    pitch: "Models with a baseline, a held-out test set and a reproducible pipeline, served behind an API.",
    audience: "Hiring and research",
    theme: "ink",
    status: "live",
  },
  {
    slug: "web",
    index: "04",
    title: "Web",
    pitch: "Booking, ticketing and admin portals built for real events and real brands.",
    audience: "Businesses",
    theme: "paper",
    cardTheme: "azure",
    status: "live",
  },
  {
    slug: "crm",
    index: "05",
    title: "CRM",
    pitch: "Lead capture, scoring and follow-up wired into a pipeline a team can actually use.",
    audience: "Sales teams",
    theme: "mist",
    status: "soon",
  },
];

export const domainHref = (d: Domain) => `/${d.slug}`;
