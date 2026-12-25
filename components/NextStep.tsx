// Shown only where the walkthrough is tapped through instead of scrolled.
export default function NextStep({ active, count, go }: { active: number; count: number; go: (i: number) => void }) {
  const last = active === count - 1;
  return (
    <button
      onClick={() => go(last ? 0 : active + 1)}
      className="mt-5 rounded-[10px] bg-accent px-5 py-3 text-[15px] font-semibold text-accent-fg roomy:hidden"
    >
      {last ? "Start again" : "Next step →"}
    </button>
  );
}
