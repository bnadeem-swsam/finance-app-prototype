import { Card, CardHeader } from "./ui/Card";
import { goals } from "@/lib/data";
import { formatCompactPKR } from "@/lib/format";

export function GoalsCard() {
  return (
    <Card>
      <CardHeader title="Financial Goals" subtitle="Progress toward targets" />
      <ul className="space-y-5 p-5">
        {goals.map((g) => {
          const pct = Math.min(100, Math.round((g.current / g.target) * 100));
          return (
            <li key={g.name}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-medium text-ink">{g.name}</span>
                <span className="tabular-nums text-slate-500">
                  {formatCompactPKR(g.current)} / {formatCompactPKR(g.target)}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${pct}%`, backgroundColor: g.color }}
                />
              </div>
              <p className="mt-1 text-xs text-slate-400">{pct}% funded</p>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
