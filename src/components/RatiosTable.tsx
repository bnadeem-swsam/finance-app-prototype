import { Card, CardHeader } from "./ui/Card";
import { companyRatios, ratioYearColumns } from "@/lib/data";
import { formatNumber } from "@/lib/format";

const ratioCell = (v: number | null) => (v == null ? "—" : formatNumber(v, 2));

// Small 0-5 gauge bar used for the Vs Industry / Vs History columns.
function Gauge({ score }: { score: number | null }) {
  if (score == null) return <span className="text-slate-300">—</span>;
  const pct = Math.max(0, Math.min(100, (score / 5) * 100));
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-brand-500" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs tabular-nums text-slate-400">{score.toFixed(1)}</span>
    </div>
  );
}

// Headline ratios surfaced as tiles above the full list. `pct` appends "%".
const MAIN_RATIOS: { label: string; pct?: boolean }[] = [
  { label: "Price to Earnings" },
  { label: "Basic EPS" },
  { label: "Dividend Yield (%)", pct: true },
  { label: "Return on Common Equity", pct: true },
  { label: "Debt to Equity" },
  { label: "Price to Book Value" },
  { label: "Net Income Margin", pct: true },
  { label: "Current Ratio" },
];

const ratioByLabel = Object.fromEntries(companyRatios.map((r) => [r.label, r]));

export function RatiosTable({
  title = "Ratios",
  subtitle = "Vs Industry / Vs History gauges, TTM and 5-year history (illustrative)",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <Card>
      <CardHeader title={title} subtitle={subtitle} />

      {/* Headline ratios as tiles */}
      <div className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-3 lg:grid-cols-4">
        {MAIN_RATIOS.map(({ label, pct }) => {
          const r = ratioByLabel[label];
          if (!r) return null;
          return (
            <div
              key={label}
              className="rounded-2xl border border-slate-200/80 bg-app p-4"
            >
              <p className="truncate text-xs font-medium text-slate-500">{label}</p>
              <p className="mt-1 text-2xl font-bold tracking-tight text-ink">
                {r.ttm == null ? "—" : `${formatNumber(r.ttm, 2)}${pct ? "%" : ""}`}
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-wider text-slate-400">
                  TTM
                </span>
                <Gauge score={r.vsIndustry} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="max-h-[560px] overflow-auto border-t border-slate-100">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="sticky top-0 z-10">
            <tr className="border-b border-slate-100 bg-surface text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="sticky left-0 bg-surface px-5 py-3">Ratio</th>
              <th className="px-5 py-3">Vs Industry</th>
              <th className="px-5 py-3">Vs History</th>
              <th className="px-5 py-3 text-right">TTM</th>
              {ratioYearColumns.map((y) => (
                <th key={y} className="px-5 py-3 text-right">
                  {y}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {companyRatios.map((r) => (
              <tr key={r.label} className="hover:bg-slate-50/60">
                <td className="sticky left-0 whitespace-nowrap bg-surface px-5 py-3 font-medium text-ink">
                  {r.label}
                </td>
                <td className="px-5 py-3">
                  <Gauge score={r.vsIndustry} />
                </td>
                <td className="px-5 py-3">
                  <Gauge score={r.vsHistory} />
                </td>
                <td className="px-5 py-3 text-right font-semibold tabular-nums text-ink">
                  {ratioCell(r.ttm)}
                </td>
                {r.years.map((v, i) => (
                  <td key={i} className="px-5 py-3 text-right tabular-nums text-slate-600">
                    {ratioCell(v)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
