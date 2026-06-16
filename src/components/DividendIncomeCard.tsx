import { Card, CardHeader } from "./ui/Card";
import { dividendHistory } from "@/lib/data";
import { formatPKR, formatCompactPKR } from "@/lib/format";

export function DividendIncomeCard() {
  const max = Math.max(...dividendHistory.map((d) => d.amount));
  const total = dividendHistory.reduce((acc, d) => acc + d.amount, 0);
  const avg = Math.round(total / dividendHistory.length);

  return (
    <Card>
      <CardHeader
        title="Dividend Income"
        subtitle="Last 6 months"
        action={
          <div className="text-right">
            <p className="text-sm font-bold text-ink">{formatPKR(total)}</p>
            <p className="text-xs text-slate-400">total received</p>
          </div>
        }
      />
      <div className="p-5">
        <div className="flex h-40 items-end justify-between gap-3">
          {dividendHistory.map((d) => {
            const h = Math.max(6, Math.round((d.amount / max) * 100));
            return (
              <div
                key={d.month}
                className="group flex flex-1 flex-col items-center gap-2"
              >
                <span className="text-[11px] font-medium tabular-nums text-slate-400 opacity-0 transition-opacity group-hover:opacity-100">
                  {formatCompactPKR(d.amount)}
                </span>
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-brand-600 to-brand-400 transition-all"
                  style={{ height: `${h}%` }}
                />
                <span className="text-xs text-slate-500">{d.month}</span>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-slate-400">
          Average{" "}
          <span className="font-semibold text-slate-600">{formatPKR(avg)}</span>{" "}
          per month across funds &amp; stocks.
        </p>
      </div>
    </Card>
  );
}
