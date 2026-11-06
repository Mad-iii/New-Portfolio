// All content lives here. Anything in [brackets] is a placeholder to replace.

export const profile = {
  name: "Mahd Sadiq",
  studio: "Aghaaz",
  tagline:
    "White-label automation for marketing agencies: client reporting, lead follow-up and creative pipelines, delivered under your brand.",
  calUrl: "https://cal.com/[your-handle]/15min",
  email: "[you@example.com]",
  github: "https://github.com/Mad-iii",
  linkedin: "https://www.linkedin.com/in/[your-handle]",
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
      "cpa           $22.74    -4.4% WoW",
      "⚑ anomaly: Campaign B CTR -31%",
    ],
  },
  {
    k: "03", title: "Explain and verify",
    body: "The model only sees a fact sheet. Every number it writes is checked against that sheet. If it invents one, the output is rejected and a safe template is used.",
    lines: [
      '✓ "conversions rose 11%"      matches fact sheet',
      '✓ "CPA fell to $22.74"        matches fact sheet',
      '✗ "ROAS of 5.1"               not in fact sheet',
      "-> output rejected, template used",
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
  seed: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  built: string[];
  result: string[];
  metric?: { value: string; label: string };
  video?: string; // e.g. "/videos/lead.mp4", optional hover loop
};

export const cases: CaseStudy[] = [
  {
    id: "lead",
    metric: { value: "30s", label: "target first reply" },
    seed: "dental-clinic",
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
      "Response time: [from X hours to Y seconds, add measured value]",
      "100% of leads logged with a score",
      "Demo environment, not live client data",
    ],
  },
  {
    id: "reporting",
    metric: { value: "3 hrs", label: "saved / client / month (est.)" },
    seed: "analytics-desk",
    tag: "Demo project · Agency reporting",
    title: "Weekly client reports in minutes, not hours",
    summary: "Branded PDF, live dashboard and email, with an AI summary where every number is verified.",
    problem: "Agencies spend hours each month copying numbers from ad platforms into reports, and clients still ask what the numbers mean.",
    built: [
      "Connectors that pull Meta, Google Ads and GA4 data into one format",
      "A metrics engine that calculates every figure in code",
      "AI commentary checked against the data, with a template fallback",
      "Branded PDF, dashboard and email on a weekly schedule",
    ],
    result: [
      "Report time: [from X hours to Y minutes, add measured value]",
      "Zero unverified figures in the narrative",
      "Synthetic data demo",
    ],
  },
  {
    id: "creative",
    metric: { value: "WIP", label: "in build" },
    seed: "studio-shoot",
    tag: "In progress · E-commerce",
    title: "AI ad-creative pipeline with human approval",
    summary: "Copy angles and creative variations in batches, with an approval step to protect brand quality.",
    problem: "Creative volume is the bottleneck in paid social, and raw AI output is inconsistent.",
    built: [
      "[Placeholder: describe the pipeline once it is built]",
      "Approval queue so nothing ships unreviewed",
    ],
    result: ["[Add outcome when complete]"],
  },
];

export const services = [
  { seed: "reply-speed", title: "Lead follow-up and qualification", body: "Instant replies, AI scoring, CRM logging and alerts, so no lead goes cold.", tags: ["Chat or form", "Scoring", "CRM sync"] },
  { seed: "data-report", title: "Automated client reporting", body: "Branded PDFs, live dashboards and AI summaries where every number is verified.", tags: ["Meta · Google · GA4", "PDF + dashboard", "Scheduled"] },
  { seed: "creative-lab", title: "AI creative pipelines", body: "Ad copy angles and creative variations with a human approval step for brand control.", tags: ["Copy angles", "Variations", "Approval queue"] },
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
  { q: "What about time zones?", a: "I am based in Pakistan (UTC+5). I schedule calls and check-ins to overlap with your working hours. [Confirm the overlap hours you can offer.]" },
];

export const stack = [
  { name: "Python", note: "Pipelines, pandas, reporting" },
  { name: "LLM APIs", note: "Commentary, scoring, agents" },
  { name: "Next.js", note: "Dashboards and front ends" },
  { name: "TypeScript", note: "Typed, maintainable UI code" },
  { name: "GitHub Actions", note: "Scheduled automation" },
  { name: "Apps Script", note: "Lightweight Google workflows" },
];