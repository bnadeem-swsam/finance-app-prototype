import { Card, CardHeader, Badge } from "./ui/Card";
import { RepeatIcon, CalendarIcon, PlusIcon } from "./icons";
import { sipPlans } from "@/lib/data";
import { formatPKR } from "@/lib/format";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });
}

export function SIPCard() {
  const monthlyTotal = sipPlans
    .filter((p) => p.active && p.frequency === "Monthly")
    .reduce((acc, p) => acc + p.amount, 0);

  return (
    <Card>
      <CardHeader
        title="Recurring Investments"
        subtitle={`${formatPKR(monthlyTotal)} / month automated`}
        action={
          <button className="flex items-center gap-1 rounded-lg bg-brand-50 px-2.5 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100">
            <PlusIcon className="h-3.5 w-3.5" />
            New plan
          </button>
        }
      />
      <ul className="divide-y divide-slate-50">
        {sipPlans.map((p) => (
          <li key={p.symbol} className="flex items-center gap-3 px-5 py-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <RepeatIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">{p.fund}</p>
              <p className="flex items-center gap-1 text-xs text-slate-400">
                <CalendarIcon className="h-3.5 w-3.5" />
                {p.frequency} · next {formatDate(p.nextDate)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold tabular-nums text-ink">
                {formatPKR(p.amount)}
              </p>
              <Badge tone={p.active ? "positive" : "neutral"}>
                {p.active ? "Active" : "Paused"}
              </Badge>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
