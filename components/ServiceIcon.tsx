import type { ReactNode } from "react";

export type IconName = "lead" | "report" | "creative";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const paths: Record<IconName, ReactNode> = {
  lead: (
    <g {...stroke}>
      <path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
      <path d="M13 8l-3 4h4l-3 4" />
    </g>
  ),
  report: (
    <g {...stroke}>
      <path d="M6 3h9l4 4v14H6z" /><path d="M15 3v4h4" />
      <path d="M9 17v-3M12 17v-6M15 17v-4" />
    </g>
  ),
  creative: (
    <g {...stroke}>
      <rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" /><path d="M15 17.5l2 2 4-4.5" />
    </g>
  ),
};

export default function ServiceIcon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      {paths[name]}
    </svg>
  );
}