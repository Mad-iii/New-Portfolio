export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <rect width="32" height="32" rx="8" fill="var(--accent, #1f4fff)" />
      <path
        d="M8 23V9l8 9 8-9v14"
        fill="none" stroke="var(--accent-fg, #fff)" strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  );
}