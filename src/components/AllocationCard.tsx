import { Card, CardHeader } from "./ui/Card";
import { allocation } from "@/lib/data";
import { formatCompactPKR } from "@/lib/format";

const SIZE = 180;
const STROKE = 22;
const R = (SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;

export function AllocationCard() {
  let offset = 0;

  return (
    <Card>
      <CardHeader title="Asset Allocation" subtitle="By category" />
      <div className="flex flex-col items-center gap-6 p-5 sm:flex-row">
        <div className="relative shrink-0" style={{ width: SIZE, height: SIZE }}>
          <svg
            width={SIZE}
            height={SIZE}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="-rotate-90"
          >
            {allocation.map((slice) => {
              const len = (slice.pct / 100) * C;
              const circle = (
                <circle
                  key={slice.label}
                  cx={SIZE / 2}
                  cy={SIZE / 2}
                  r={R}
                  fill="none"
                  stroke={slice.color}
                  strokeWidth={STROKE}
                  strokeDasharray={`${len} ${C - len}`}
                  strokeDashoffset={-offset}
                  strokeLinecap="butt"
                />
              );
              offset += len;
              return circle;
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs text-slate-500">Holdings</span>
            <span className="text-xl font-bold text-ink">{allocation.length}</span>
            <span className="text-[11px] text-slate-400">categories</span>
          </div>
        </div>

        <ul className="w-full space-y-3">
          {allocation.map((slice) => (
            <li key={slice.label} className="flex items-center gap-3">
              <span
                className="h-3 w-3 shrink-0 rounded-sm"
                style={{ backgroundColor: slice.color }}
              />
              <span className="flex-1 text-sm text-slate-600">{slice.label}</span>
              <span className="text-sm font-semibold text-ink">{slice.pct}%</span>
              <span className="w-20 text-right text-xs text-slate-400">
                {formatCompactPKR(slice.value)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
