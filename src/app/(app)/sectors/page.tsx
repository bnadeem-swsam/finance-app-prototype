import { PageHeader } from "@/components/PageHeader";
import { Card, CardHeader } from "@/components/ui/Card";
import { sectorPerformance } from "@/lib/data";
import { formatPct, formatNumber, changeColor } from "@/lib/format";

export const metadata = { title: "Sectors · Sarmaya" };

function tileBg(change: number): string {
  const intensity = Math.min(1, Math.abs(change) / 2.5);
  const alpha = (0.08 + 0.28 * intensity).toFixed(2);
  return change >= 0
    ? `rgba(16,163,74,${alpha})`
    : `rgba(220,38,38,${alpha})`;
}

export default function SectorsPage() {
  const sorted = [...sectorPerformance].sort((a, b) => b.changePct - a.changePct);

  return (
    <>
      <PageHeader
        title="Sector Performance"
        subtitle="PSX sectors by today's change, market cap and breadth"
        crumbs={[{ label: "Markets" }, { label: "Sectors" }]}
      />

      <div className="space-y-6">
        {/* Heatmap */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {sorted.map((s) => (
            <div
              key={s.sector}
              className="rounded-2xl border border-slate-200/60 p-4"
              style={{ backgroundColor: tileBg(s.changePct) }}
            >
              <p className="text-sm font-semibold text-ink">{s.sector}</p>
              <p className={`mt-1 text-lg font-bold tabular-nums ${changeColor(s.changePct)}`}>
                {formatPct(s.changePct)}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                SAR {formatNumber(s.marketCapBn)}B cap
              </p>
            </div>
          ))}
        </div>

        {/* Detail table */}
        <Card>
          <CardHeader title="All Sectors" subtitle={`${sectorPerformance.length} sectors`} />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-medium uppercase tracking-wide text-slate-400">
                  <th className="px-5 py-3">Sector</th>
                  <th className="px-5 py-3 text-right">Change</th>
                  <th className="px-5 py-3 text-right">Market Cap</th>
                  <th className="px-5 py-3 text-right">Volume</th>
                  <th className="px-5 py-3 text-right">Breadth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {sorted.map((s) => (
                  <tr key={s.sector} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3.5 text-sm font-medium text-ink">{s.sector}</td>
                    <td className={`px-5 py-3.5 text-right text-sm font-semibold tabular-nums ${changeColor(s.changePct)}`}>
                      {formatPct(s.changePct)}
                    </td>
                    <td className="px-5 py-3.5 text-right text-sm tabular-nums text-slate-600">
                      SAR {formatNumber(s.marketCapBn)}B
                    </td>
                    <td className="px-5 py-3.5 text-right text-sm tabular-nums text-slate-600">
                      {formatNumber(s.volumeMn, 1)}M
                    </td>
                    <td className="px-5 py-3.5 text-right text-sm tabular-nums">
                      <span className="text-emerald-600">{s.advancers}↑</span>{" "}
                      <span className="text-rose-600">{s.decliners}↓</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </>
  );
}
