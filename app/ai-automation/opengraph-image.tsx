import { shareCard } from "@/lib/shareCard";

export const alt = "AI and automation work by Mahd Sadiq";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareCard({ top: "Demos and code", title: "AI and automation", note: "Client reports in minutes. Lead replies in seconds." });
}
