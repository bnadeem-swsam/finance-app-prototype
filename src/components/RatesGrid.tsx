import { Card, CardHeader } from "./ui/Card";
import { type RateItem } from "@/lib/data";
import { formatNumber, changeColor } from "@/lib/format";

function RateTile({ r }: { r: RateItem }) {
  const decimals = Number.isInteger(r.price) ? 0 : 2;
  const sign = r.change > 0 ? "+" : "";
  const pctSign = r.changePct > 0 ? "+" : "";
  return (
    <div className="rounded-xl border border-slate-200/80 bg-surface p-3">
      <p className="text-xs font-semibold text-ink">{r.pair}</p>
      <p className="mt-0.5 text-sm font-bold tabular-nums text-ink">
        PKR {formatNumber(r.price, decimals)}
      </p>
      <p className={`text-xs tabular-nums ${changeColor(r.changePct)}`}>
        {sign}
        {formatNumber(r.change, 2)} ({pctSign}
        {r.changePct.toFixed(2)}%)
      </p>
    </div>
  );
}

export function RatesGrid({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle?: string;
  items: RateItem[];
}) {
  return (
    <Card>
      <CardHeader title={title} subtitle={subtitle} />
      <div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {items.map((r) => (
          <RateTile key={r.pair} r={r} />
        ))}
      </div>
    </Card>
  );
}
