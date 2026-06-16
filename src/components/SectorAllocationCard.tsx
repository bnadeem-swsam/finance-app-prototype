import { Card, CardHeader } from "./ui/Card";
import { sectorAllocation } from "@/lib/data";

export function SectorAllocationCard() {
  return (
    <Card>
      <CardHeader title="Sector Exposure" subtitle="Equity holdings by PSX sector" />
      <ul className="space-y-4 p-5">
        {sectorAllocation.map((s) => (
          <li key={s.label}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-600">{s.label}</span>
              <span className="font-semibold tabular-nums text-ink">{s.pct}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full"
                style={{ width: `${s.pct}%`, backgroundColor: s.color }}
              />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
