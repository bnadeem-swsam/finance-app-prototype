import Link from "next/link";
import { Card, CardHeader, Badge } from "./ui/Card";
import { holdings as allHoldings, type Holding } from "@/lib/data";
import { formatPKR, formatNumber, formatPct, changeColor } from "@/lib/format";

function AssetCell({ h }: { h: Holding }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-xs font-bold text-brand-700">
        {h.symbol.slice(0, 3)}
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-ink">{h.name}</p>
        <p className="text-xs text-slate-400">
          {h.symbol} · {h.category}
        </p>
      </div>
    </div>
  );
}

export function HoldingsTable({
  limit,
  title = "Your Holdings",
  subtitle,
}: {
  limit?: number;
  title?: string;
  subtitle?: string;
}) {
  const holdings = limit ? allHoldings.slice(0, limit) : allHoldings;

  return (
    <Card>
      <CardHeader
        title={title}
        subtitle={subtitle ?? `${allHoldings.length} positions`}
        action={
          <Link
            href="/portfolio"
            className="text-xs font-semibold text-brand-600 hover:text-brand-700"
          >
            View all
          </Link>
        }
      />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <tr className="border-b border-slate-100 text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="px-5 py-3 font-medium">Asset</th>
              <th className="px-5 py-3 text-right font-medium">Units</th>
              <th className="px-5 py-3 text-right font-medium">Avg / Price</th>
              <th className="px-5 py-3 text-right font-medium">Value</th>
              <th className="px-5 py-3 text-right font-medium">Return</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {holdings.map((h) => (
              <tr key={h.symbol} className="transition-colors hover:bg-slate-50/60">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <AssetCell h={h} />
                    <Badge tone={h.type === "Stock" ? "brand" : "neutral"}>
                      {h.type === "Stock" ? "Stock" : "Fund"}
                    </Badge>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-right text-sm tabular-nums text-slate-600">
                  {formatNumber(h.units, h.type === "Stock" ? 0 : 2)}
                </td>
                <td className="px-5 py-3.5 text-right text-sm tabular-nums text-slate-600">
                  <div>{formatPKR(h.price, 2)}</div>
                  <div className="text-xs text-slate-400">
                    avg {formatPKR(h.avgCost, 2)}
                  </div>
                </td>
                <td className="px-5 py-3.5 text-right text-sm font-semibold tabular-nums text-ink">
                  {formatPKR(h.marketValue)}
                </td>
                <td className="px-5 py-3.5 text-right">
                  <div
                    className={`text-sm font-semibold tabular-nums ${changeColor(h.gain)}`}
                  >
                    {formatPct(h.gainPct)}
                  </div>
                  <div className={`text-xs tabular-nums ${changeColor(h.gain)}`}>
                    {h.gain >= 0 ? "+" : "-"}
                    {formatPKR(Math.abs(h.gain))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
