import { Card, CardHeader } from "./ui/Card";
import { ArrowUpIcon, ArrowDownIcon } from "./icons";
import { marketIndices, type MarketRow } from "@/lib/data";
import { formatNumber, formatPct, changeColor } from "@/lib/format";

export function MarketIndices() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {marketIndices.map((idx) => {
        const up = idx.changePct >= 0;
        return (
          <div
            key={idx.name}
            className="rounded-2xl border border-slate-200/80 bg-surface p-4 shadow-sm"
          >
            <p className="text-xs font-medium text-slate-500">{idx.name}</p>
            <p className="mt-1 text-lg font-bold tabular-nums text-ink">
              {formatNumber(idx.value, 2)}
            </p>
            <p
              className={`mt-0.5 flex items-center gap-0.5 text-xs font-semibold ${changeColor(
                idx.changePct
              )}`}
            >
              {up ? (
                <ArrowUpIcon className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownIcon className="h-3.5 w-3.5" />
              )}
              {formatPct(idx.changePct)}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export function MarketTable({
  title,
  subtitle,
  rows,
  unit = "Rs",
}: {
  title: string;
  subtitle?: string;
  rows: MarketRow[];
  unit?: string;
}) {
  return (
    <Card>
      <CardHeader title={title} subtitle={subtitle} />
      <ul className="divide-y divide-slate-50">
        {rows.map((r) => {
          const up = r.changePct >= 0;
          return (
            <li
              key={r.symbol}
              className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-slate-50/60"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
                {r.symbol.slice(0, 3)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">{r.name}</p>
                <p className="text-xs text-slate-400">
                  {r.symbol} · {r.category}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold tabular-nums text-ink">
                  {unit ? `${unit} ` : ""}
                  {formatNumber(r.price, 2)}
                </p>
                <p
                  className={`flex items-center justify-end gap-0.5 text-xs font-semibold tabular-nums ${changeColor(
                    r.changePct
                  )}`}
                >
                  {up ? (
                    <ArrowUpIcon className="h-3 w-3" />
                  ) : (
                    <ArrowDownIcon className="h-3 w-3" />
                  )}
                  {formatPct(r.changePct)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
