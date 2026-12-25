import { shareCard } from "@/lib/shareCard";

export const alt = "Web development work by Mahd Sadiq";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareCard({ top: "Projects and live sites", title: "Web development", note: "Sites that take bookings, orders and tickets." });
}
