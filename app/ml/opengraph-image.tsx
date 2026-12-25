import { shareCard } from "@/lib/shareCard";

export const alt = "Machine learning work by Mahd Sadiq";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareCard({ top: "Projects and case studies", title: "Machine learning", note: "Models you can check, not just trust." });
}
