/** Clearly fictional "trusted by" marks — no third-party logos. */
const names = ['Northwind Foods', 'Maple & Co', 'Lakeshore Pharma', 'Bluebird Retail', 'Granite Works', 'Harbourline']

export function TrustedMarks() {
  return (
    <ul className="flex flex-wrap items-center gap-4" aria-label="Example partner placeholders (fictional)">
      {names.map((n) => (
        <li key={n} className="rounded-md border border-dashed border-line px-4 py-2 font-display text-sm font-bold text-muted">
          {n}
        </li>
      ))}
    </ul>
  )
}
