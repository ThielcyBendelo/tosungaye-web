// Graphiques du tableau de bord : une seule série à la fois, valeur au survol et tableau de secours.
import { useState } from "react";
import { card } from "./ui";

const fmt = (value) => Number(value).toLocaleString("fr-FR");

const Table = ({ rows, format }) => (
  <details className="mt-2 text-xs text-neutral-500">
    <summary className="cursor-pointer">Voir en tableau</summary>
    <div className="mt-2 max-h-40 overflow-y-auto">
      <table className="w-full">
        <tbody>{rows.map((r) => <tr key={r.key || r.label}><th className="py-0.5 text-left font-normal">{r.label}</th><td className="text-right">{format(r.value)}</td></tr>)}</tbody>
      </table>
    </div>
  </details>
);

const Box = ({ title, note, action, children }) => (
  <figure className={`${card} min-w-0 p-4`}>
    <figcaption className="flex items-start justify-between gap-2">
      <span>
        <span className="block text-sm font-bold">{title}</span>
        {note && <span className="text-xs text-neutral-500">{note}</span>}
      </span>
      {action}
    </figcaption>
    {children}
  </figure>
);

// kind : « area » pour une évolution, « columns » pour des quantités par jour ou semaine.
export function TimeChart({ title, rows, kind = "columns", format = fmt, action }) {
  const [hover, setHover] = useState(null);
  const max = Math.max(1, ...rows.map((r) => r.value));
  const total = rows.reduce((sum, r) => sum + r.value, 0);
  const x = (i) => (rows.length > 1 ? (i / (rows.length - 1)) * 100 : 50);
  const y = (v) => 100 - (v / max) * 92;
  const line = rows.map((r, i) => `${i ? "L" : "M"}${x(i)},${y(r.value)}`).join(" ");
  const shown = hover === null ? null : rows[hover];

  return (
    <Box title={title} note={shown ? `${shown.label} : ${format(shown.value)}` : `Total : ${format(total)} · maximum : ${format(Math.max(0, ...rows.map((r) => r.value)))}`} action={action}>
      <div className="relative mt-3 h-40 border-b border-neutral-200" onMouseLeave={() => setHover(null)}>
        {[25, 50, 75].map((top) => <span key={top} className="absolute inset-x-0 border-t border-dashed border-neutral-200/70" style={{ top: `${top}%` }} />)}
        {kind === "area" && (
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible text-emerald-600" aria-hidden="true">
            <path d={`${line} L${x(rows.length - 1)},100 L${x(0)},100 Z`} fill="currentColor" opacity="0.12" />
            <path d={line} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          </svg>
        )}
        <div className="absolute inset-0 flex items-end gap-0.5">
          {rows.map((r, i) => (
            <button key={r.key || r.label} type="button" aria-label={`${r.label} : ${format(r.value)}`} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onClick={() => setHover(i)} className={`relative flex h-full flex-1 items-end justify-center ${hover === i ? "bg-neutral-500/10" : ""}`}>
              {kind === "columns"
                ? <span className="w-full max-w-6 rounded-t bg-emerald-600" style={{ height: `${(r.value / max) * 92}%` }} />
                : hover === i && <span className="absolute h-2 w-2 translate-y-1 rounded-full bg-emerald-600 ring-2 ring-surface" style={{ bottom: `${(r.value / max) * 92}%` }} />}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-1 flex justify-between text-[10px] text-neutral-500"><span>{rows[0]?.label}</span><span>{rows.at(-1)?.label}</span></div>
      <Table rows={rows} format={format} />
    </Box>
  );
}

export function Bars({ title, rows, format = fmt }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <Box title={title}>
      {!rows.length && <p className="py-6 text-center text-sm text-neutral-500">Aucune donnée.</p>}
      <ul className="mt-3 space-y-2.5">
        {rows.map((r) => (
          <li key={r.label} title={`${r.label} : ${format(r.value)}`} className="grid grid-cols-[110px_1fr_auto] items-center gap-2 text-xs">
            <span className="truncate">{r.label}</span>
            <span className="h-3"><span className={`block h-full rounded-r transition-all duration-700 ${r.color || "bg-emerald-600"}`} style={{ width: `${(r.value / max) * 100}%` }} /></span>
            <strong>{format(r.value)}</strong>
          </li>
        ))}
      </ul>
    </Box>
  );
}
