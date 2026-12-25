import { shareCard } from "@/lib/shareCard";

export const alt = "Mahd Sadiq: AI, automation, machine learning and web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareCard({ home: true, top: "AI · Automation · ML · Web", title: "Mahd Sadiq", note: "AI systems that can be checked." });
}
