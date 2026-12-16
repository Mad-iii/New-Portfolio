// Flagship project per domain, used on the hub. Full project lists will live here too as domain pages get built.
import type { DomainSlug } from "./domains";

export type Project = {
  slug: string;
  domain: DomainSlug;
  title: string;
  summary: string;
  featured?: boolean;
  proof: { value: string; label: string };
  checkedBy: string; // how this project's output is verified, the thread across every domain
  links: { demo?: string; repo?: string; page?: string };
};

export const projects: Project[] = [
  {
    slug: "breast-cancer-triage",
    domain: "ml",
    title: "Breast cancer triage service",
    summary: "A FastAPI model service, versioned with DVC and shipped in Docker.",
    featured: true,
    proof: { value: "97.5%", label: "malignant recall, held-out test set" },
    checkedBy: "Held-out test set, reproducible with DVC",
    links: { repo: "https://github.com/Mad-iii/Breast-Cancer-Triage-Service" },
  },
  {
    slug: "client-reporting",
    domain: "automation",
    title: "Client reporting automation",
    summary: "Weekly PDF, dashboard and email, with an AI summary checked against computed numbers.",
    featured: true,
    proof: { value: "~7 hrs", label: "saved per client per month (estimate)" },
    checkedBy: "Every number in the AI text is matched to a fact sheet",
    links: {
      demo: "https://mad-iii.github.io/client-reporting-automation/",
      repo: "https://github.com/Mad-iii/client-reporting-automation",
      page: "/automation#cases",
    },
  },
  {
    slug: "rag-chatbot",
    domain: "ai",
    title: "RAG chatbot",
    summary: "Ask a PDF a question and get an answer cited by page.",
    featured: true,
    proof: { value: "Cited", label: "every answer points to a page" },
    checkedBy: "Answers carry page citations you can open",
    links: { repo: "https://github.com/Mad-iii/RAG-Chatbot" },
  },
];

export const flagshipOf = (domain: DomainSlug) =>
  projects.find((p) => p.domain === domain && p.featured);
