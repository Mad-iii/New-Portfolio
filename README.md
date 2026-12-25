# Mahd Sadiq | Portfolio

White-label AI automation for marketing agencies: client reporting, lead follow-up and creative pipelines, delivered under the agency's brand.

**Live:** https://mahdsadiq.vercel.app

## Site map

```mermaid
flowchart TD
    H[Hub] --> A[AI and automation<br/>the main page to share]
    H --> M[Machine learning]
    H --> W[Web]
    H --> D[Other areas]
    D --> C[Case studies]
    L[lib/<br/>all content] -.-> H
```

## What's on the AI and automation page (`/ai-automation`)

- **Hero:** a before/after lens contrasting a manual spreadsheet workflow with the automated system.
- **Demos:** a scroll-driven walkthrough of the client-reporting pipeline, an animated lead-qualification chat, and a gallery of the five deliverables a client receives.
- **Accuracy:** an AI summary where every figure is checked against a fact sheet, plus a savings calculator.
- **AI apps:** Scholar, Formant, Mailmind and the airport agents, read from `lib/projects.ts`.
- **Case studies, services, process, about and FAQ, contact.**
- **Extras:** command palette (`Ctrl/⌘ + K`), four section themes, custom cursor on mouse devices, full `prefers-reduced-motion` support.

## The work behind it

| System | Live demo | Code |
| --- | --- | --- |
| Client reporting automation | https://mad-iii.github.io/client-reporting-automation/ | https://github.com/Mad-iii/client-reporting-automation |
| Lead follow-up and qualification | Google Apps Script web app (linked from the site) | n/a |
| AI ad-creative pipeline with human approval | https://ad-creative-pipeline-orpin.vercel.app | https://github.com/Mad-iii/Ad-Creative-Pipeline |

Demos use synthetic data. No real client data appears anywhere on the site.

## How the savings calculator works

```
hours saved / month = round(clients × 4 reports × hours per report × 0.85)
value / month       = hours saved × team cost per hour
```

The 85% is the assumed reduction in manual work. At the defaults (12 clients, 0.75 h, $25) that is 31 hours and $775. Per client, 0.75 h × 4 × 0.85 = 2.55 h, shown as "~2.5 hrs" on the reporting case study. The 45 minutes per report matches the client-reporting-automation README. All figures are estimates, not quotes.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4
- framer-motion
- `next/font`: Hanken Grotesk and IBM Plex Mono

No backend, no CMS, no environment variables.

## Project structure

```
app/          layout, page, icon.svg, Open Graph image, global CSS and themes
assets/       fonts for the share cards (lib/shareCard.tsx draws the picture shown on WhatsApp, Meta apps and LinkedIn)
components/   one file per section, plus shared UI (Nav, Palette, Cursor, Logo, ServiceIcon, ...)
lib/          site.ts, domains.ts, projects.ts, automation.ts, web.ts (content), plus motion and media helpers
```

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Editing content

Areas of work are in `lib/domains.ts` and projects in `lib/projects.ts`. The AI and automation page (profile, links, demo chat, case studies, services, FAQs) is in `lib/automation.ts`, and the web page is in `lib/web.ts`. Case studies and services pick an icon from `components/ServiceIcon.tsx` (`"lead"`, `"report"` or `"creative"`). Colors for the four themes are defined in `app/globals.css`.

## Deploy

Deployed on Vercel. Push to the main branch and Vercel builds it.

## Contact

Mahd Sadiq · [mahdsadiq180@gmail.com](mailto:mahdsadiq180@gmail.com) · [LinkedIn](https://www.linkedin.com/in/mahd-sadiq/) · [Book a 15-minute call](https://cal.com/mahd-sadiq/15min)

© 2026 Mahd Sadiq · Aghaaz

## License

MIT. See [LICENSE](LICENSE).
