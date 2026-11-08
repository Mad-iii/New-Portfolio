// All content lives here. Anything in [brackets] is a placeholder to replace.
import type { IconName } from "@/components/ServiceIcon";
export const profile = {
  name: "Mahd Sadiq",
  studio: "Aghaaz",
  tagline:
    "White-label automation for marketing agencies: client reporting, lead follow-up and creative pipelines, delivered under your brand.",
  calUrl: "https://cal.com/mahd-sadiq/15min",
  email: "mahdsadiq180@gmail.com",
  github: "https://github.com/Mad-iii",
  linkedin: "https://www.linkedin.com/in/mahd-sadiq/",
  timezone: "Pakistan (UTC+5)",
};

export const marquee = [
  "Python", "pandas", "Google Apps Script", "GitHub Actions", "ReportLab",
  "Chart.js", "OpenRouter", "Google Sheets", "Next.js", "TypeScript",
];

export const links = {
  leadDemo: "https://script.google.com/macros/s/AKfycbxAph9nvjTCQ2vsx9qyVQ8cKjQZ3OiEJxkuEThaVyHEO-znLcZtOTCnzBpbWkCfjwy6/exec",
  reportDemo: "https://mad-iii.github.io/client-reporting-automation/",
  reportRepo: "https://github.com/Mad-iii/client-reporting-automation",
  creativeDemo: "https://ad-creative-pipeline-orpin.vercel.app",
  creativeRepo: "https://github.com/Mad-iii/Ad-Creative-Pipeline",
};

export const stages = [
  {
    k: "01", title: "Connect",
    body: "One connector per source (Meta Ads, Google Ads, GA4), each returning the same table format. Real APIs drop in without touching the rest of the pipeline.",
    lines: [
      "connectors/meta_ads.py    -> table",
      "connectors/google_ads.py  -> table",
      "connectors/ga4.py         -> table",
      "schema: date, campaign, spend, clicks, conversions",
    ],
  },
  {
    k: "02", title: "Compute",
    body: "Every KPI, week-over-week change and anomaly flag is calculated in code with pandas. The model never does arithmetic.",
    lines: [
      "spend         $4,820    +6.2% WoW",
      "conversions      212   +11.0% WoW",
      "cpa           $22.74    -4.3% WoW",
      "⚑ anomaly: Campaign B CTR -31%",
    ],
  },
  {
    k: "03", title: "Explain and verify",
    body: "The model only sees a fact sheet. Every number it writes is checked against that sheet. If it invents one, the output is rejected and a safe template is used.",
    lines: [
      '✓ "conversions rose 11%"      matches fact sheet',
      '✓ "CPA fell to $22.74"        matches fact sheet',
      '✓ "ROAS of 5.1"               matches fact sheet',
      "-> output accepted",
    ],
  },
  {
    k: "04", title: "Deliver",
    body: "A branded PDF, a live dashboard and a ready-to-send email, generated on a schedule with no one opening a spreadsheet.",
    lines: [
      "report.pdf     branded, 4 pages",
      "dashboard      live link",
      "email.html     PDF attached",
      "schedule       Mondays 08:00 via GitHub Actions",
    ],
  },
];

export const chat = [
  { from: "lead", text: "Hi, I would like to know about teeth whitening." },
  { from: "bot", text: "Happy to help! Is this for yourself, and roughly when are you hoping to start?" },
  { from: "lead", text: "Me. Ideally within the next two weeks." },
  { from: "bot", text: "Great. Have you had whitening before, and do you have a budget range in mind?" },
  { from: "lead", text: "First time. Around $300 to $400." },
  { from: "bot", text: "Perfect, you are a good fit. Pick a time that suits you below." },
];

export type CaseStudy = {
  id: string;
  icon: IconName;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  built: string[];
  result: string[];
  metric?: { value: string; label: string };
  video?: string; // e.g. "/videos/lead.mp4", optional hover loop
  demo?: string;
  repo?: string;
};

export const cases: CaseStudy[] = [
  {
    id: "lead",
    metric: { value: "<30s", label: "First reply (demo)" },
    icon: "lead",
    demo: links.leadDemo,
    tag: "Demo project · Dental clinic",
    title: "Instant lead response and qualification",
    summary: "Leads get a reply in seconds, are scored automatically, and hot ones alert the team immediately.",
    problem: "Clinics pay for ads, but leads often wait hours for a reply and many go cold. Staff also lose time on unqualified enquiries.",
    built: [
      "Chat and form flow that replies within seconds and asks 3 to 4 qualifying questions",
      "AI scoring that sorts leads into hot, warm and cold",
      "Automatic logging to a Google Sheet CRM",
      "Instant alert for hot leads, nurture sequence for the rest",
    ],
    result: [
      "First reply in seconds, under a 30 s target (demo)",
      "100% of leads logged with a score",
      "Demo environment, not live client data",
    ],
  },
  {
    id: "reporting",
    metric: { value: "~7 hrs", label: "saved / client / month (est.)" },
    icon: "report",
    demo: links.reportDemo,
    repo: links.reportRepo,
    tag: "Demo project · Agency reporting",
    title: "Weekly client reports in minutes, not hours",
    summary: "Branded PDF, live dashboard and email, with an AI summary where every number is verified.",
    problem: "Agencies spend hours each month copying numbers from ad platforms into reports, and clients still ask what the numbers mean.",
    built: [
      "Connector layer that maps Meta, Google Ads and GA4 into one format (synthetic data in the demo)",
      "A metrics engine that calculates every figure in code",
      "AI commentary checked against the data, with a template fallback",
      "Branded PDF, dashboard and email on a weekly schedule",
    ],
    result: [
      "Report time: from about 2 hours to under 20 minutes (est.)",
      "Zero unverified figures in the narrative",
      "Synthetic data demo",
    ],
  },
  {
    id: "creative",
    metric: { value: "4 of 15", label: "blocked by code checks (seeded demo)" },
    icon: "creative",
    demo: links.creativeDemo,
    repo: links.creativeRepo,
    tag: "Demo project · E-commerce",
    title: "AI ad-creative pipeline with human approval",
    summary: "Copy angles and variants in batches. Code checks every one, a human approves, only approved copy ships.",
    problem: "Creative volume is the bottleneck in paid social, and raw AI output is inconsistent and can invent claims.",
    built: [
      "Brief and fact sheet in, 5 angles and 3 variants per angle out",
      "Plain-code checks on every variant: banned words, length limits, claims not in the fact sheet, and near-duplicates at 70% word overlap",
      "Approval queue with edit (checks re-run on save), reject-with-reason, regenerate and a timestamped audit log",
      "Model output validated with zod, with automatic failover to a backup model",
      "CSV export of approved copy only, hardened against spreadsheet formula injection",
    ],
    result: [
      "Demo batch of 15 variants with 4 blocked on purpose, one for each kind of check failure",
      "Nothing is exported without a human approval",
      "Works without an API key via a cached sample batch. Copy only, no image generation or ad publishing",
    ],
  },
];

export const services: { icon: IconName; title: string; body: string; tags: string[] }[] = [
  { icon: "lead", title: "Lead follow-up and qualification", body: "Instant replies, AI scoring, CRM logging and alerts, so no lead goes cold.", tags: ["Chat or form", "Scoring", "CRM sync"] },
  { icon: "report", title: "Automated client reporting", body: "Branded PDFs, live dashboards and AI summaries where every number is verified.", tags: ["Meta · Google · GA4", "PDF + dashboard", "Scheduled"] },
  { icon: "creative", title: "AI creative pipelines", body: "Ad copy angles and creative variations with a human approval step for brand control.", tags: ["Copy angles", "Variations", "Approval queue"] },
];

export const process = [
  { title: "Scoping call", body: "15 minutes on where your team loses the most time, and which system would pay back fastest." },
  { title: "Pilot build", body: "I build one system on one client account, under your branding, at a pilot scope." },
  { title: "Review and refine", body: "You review real output. We tighten quality, tone and edge cases before anything scales." },
  { title: "Handover or ongoing support", body: "Either I hand it over with documentation, or I run and maintain it for you monthly." },
];

export const faqs = [
  { q: "Can it carry my agency branding?", a: "Yes. Everything is built white-label: your logo, colours and sender address. Your clients never see my name unless you want them to." },
  { q: "What if the AI gets something wrong?", a: "Numbers are calculated in code, never by the model, and every figure the AI writes is checked against the data. If a check fails, the output is rejected and a safe template is used. Client-facing output also has an optional review step." },
  { q: "Do you sign NDAs?", a: "Yes. I am happy to sign your NDA before we discuss client details." },
  { q: "What about time zones?", a: "I am based in Pakistan (UTC+5). I schedule calls and check-ins to overlap with your working hours." },
];

export const stack = [
  { name: "Python", note: "Pipelines, pandas, reporting" },
  { name: "LLM APIs", note: "Commentary, scoring, agents" },
  { name: "Next.js", note: "Dashboards and front ends" },
  { name: "TypeScript", note: "Typed, maintainable UI code" },
  { name: "GitHub Actions", note: "Scheduled automation" },
  { name: "Apps Script", note: "Lightweight Google workflows" },
];