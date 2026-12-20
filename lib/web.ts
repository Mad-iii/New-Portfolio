// Content for /web. Every fact here was read from the project's own repo.
// Usage numbers are left out on purpose: add one only when the owner has given it to you.
export type WebProject = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  fact: { value: string; label: string };
  stack: string[];
  demo?: string;
  repo?: string;
};

export const webProjects: WebProject[] = [
  {
    slug: "faisalabadtimes",
    title: "FaisalabadTimes event ticketing",
    kind: "Ticketing · client work through Aghaaz",
    summary:
      "Public ticket sales, an admin portal for the organiser, and a gate scanner login for staff on the day. Tickets are emailed as a PDF with a QR code.",
    fact: { value: "3 apps", label: "client site, admin portal and API, deployed separately" },
    stack: ["React", "Vite", "Express", "Supabase", "Nodemailer", "QR codes"],
    demo: "https://www.faisalabadtimes.co/",
    repo: "https://github.com/Mad-iii/eventflow",
  },
  {
    slug: "truckin-way",
    title: "Truckin Way Logistics",
    kind: "Business website · dispatch company",
    summary:
      "A multi-page site for a dispatch company, with light and dark modes and a privacy policy. Static, so there is no server to keep running.",
    fact: { value: "Static", label: "multi-page site, no backend to maintain" },
    stack: ["HTML", "CSS", "JavaScript"],
    demo: "https://truckinway.vercel.app/",
    // repo is private on GitHub, so no Code link until it is made public: https://github.com/Mad-iii/TruckinWay
  },
  {
    slug: "toss8",
    title: "Toss8 restaurant site",
    kind: "Ordering · restaurant",
    summary:
      "A restaurant website with a menu backed by a database and ordering that hands off to WhatsApp, plus a Gemini-powered assistant.",
    fact: { value: "WhatsApp", label: "ordering hands the order to the restaurant on WhatsApp" },
    stack: ["React 19", "TypeScript", "Tailwind", "MongoDB", "Gemini"],
    demo: "https://www.toss8.com",
    repo: "https://github.com/Mad-iii/Toss8",
  },
  {
    slug: "boxit",
    title: "BoxIt gift basket builder",
    kind: "Interactive tool · e-commerce",
    summary:
      "Set a budget, then add and remove items to build a gift basket. The running total stays visible so the customer never goes over.",
    fact: { value: "Live budget", label: "the total updates as each item is added or removed" },
    stack: ["React 19", "TypeScript", "Tailwind", "Express", "SQLite"],
    demo: "https://box-it-one.vercel.app",
    repo: "https://github.com/Mad-iii/BoxIt",
  },
  {
    slug: "dhanak",
    title: "Dhanak accessories store",
    kind: "E-commerce · accessories",
    summary:
      "A storefront for desi pop accessories with customer accounts and product reviews, on Firebase.",
    fact: { value: "Accounts + reviews", label: "customers sign in and review products" },
    stack: ["React", "TypeScript", "Firebase", "Express"],
    demo: "https://dhanak.vercel.app",
    repo: "https://github.com/Mad-iii/Dhanak",
  },
  {
    slug: "beacon-of-hope",
    title: "Beacon of Hope therapy centre",
    kind: "Service website · therapy and early intervention",
    summary:
      "A site for a children's therapy centre: a page per service, parent-facing guides, team and testimonials, and a book-a-call form with a WhatsApp button.",
    fact: { value: "6 services", label: "each with its own page, plus a booking form and WhatsApp contact" },
    stack: ["Next.js", "TypeScript", "Tailwind"],
    demo: "https://beaconofhopepk.vercel.app/",
    repo: "https://github.com/Mad-iii/Beacon-of-hope",
  },
  {
    slug: "aghaaz-site",
    title: "Aghaaz agency site",
    kind: "Own site · my agency",
    summary: "The website for Aghaaz, the agency I run, covering web, design, video, Meta ads and AI automation.",
    fact: { value: "Own brand", label: "designed and built for my own agency" },
    stack: ["Next.js"],
    demo: "https://aghaaz.agency",
    // repo is private on GitHub, so no Code link until it is made public: https://github.com/Mad-iii/Aghaaz-Portfolio
  },
];

export const webAreas = [
  { t: "Ticketing and booking", b: "Public sales page, admin portal, gate scanner and emailed QR tickets." },
  { t: "Ordering and stores", b: "Menus, carts and accounts, with orders handed to WhatsApp where that is how the business works." },
  { t: "Tools customers use", b: "Interactive builders that keep a budget or a quote visible while the customer chooses." },
  { t: "Service-business sites", b: "Clear service pages, a booking form and a WhatsApp button for clinics, dispatch and agencies." },
];