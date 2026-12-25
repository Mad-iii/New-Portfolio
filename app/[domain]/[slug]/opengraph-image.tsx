import { notFound } from "next/navigation";
import { domains } from "@/lib/domains";
import { projects } from "@/lib/projects";
import { shareCard } from "@/lib/shareCard";

export const alt = "Case study by Mahd Sadiq";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ domain: string; slug: string }> }) {
  const { domain, slug } = await params;
  const p = projects.find((x) => x.study && x.domain === domain && x.slug === slug);
  const d = domains.find((x) => x.slug === domain);
  if (!p || !d) notFound();
  return shareCard({ top: `${d.title} · Case study`, title: p.title, big: p.proof.value, note: p.proof.label });
}
