export default function StudyTable({
  caption, cols, rows, highlight,
}: { caption: string; cols: string[]; rows: string[][]; highlight?: number }) {
  return (
    <figure className="my-8">
      <div className="overflow-x-auto rounded-[16px] border border-line bg-surface">
        <table className="w-full min-w-[34rem] border-collapse text-left text-[15px] tabular-nums">
          <thead>
            <tr className="border-b border-line font-mono text-xs text-muted">
              {cols.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 font-medium">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={`border-b border-line last:border-0 ${i === highlight ? "bg-accent/10 font-semibold" : ""}`}>
                {r.map((c, j) => (
                  <td key={j} className="px-4 py-3.5">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
