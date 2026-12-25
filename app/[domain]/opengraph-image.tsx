import { notFound } from "next/navigation";
import { domains } from "@/lib/domains";
import { shareCard } from "@/lib/shareCard";

export const alt = "Work by Mahd Sadiq";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ domain: string }> }) {
  const { domain } = await params;
  const d = domains.find((x) => x.slug === domain && x.status === "live");
  if (!d) notFound();
  return shareCard({ top: "Projects and case studies", title: d.title, note: d.pitch });
}
