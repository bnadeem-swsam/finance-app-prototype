"use client";

import { useState } from "react";
import { Card } from "./ui/Card";
import { performance, type Range } from "@/lib/data";
import { formatPKR, formatPct, changeColor } from "@/lib/format";

const RANGES: Range[] = ["1M", "3M", "6M", "1Y", "ALL"];

// viewBox coordinate space; the SVG scales to its container width.
const W = 600;
const H = 240;
const PAD_X = 8;
const PAD_TOP = 16;
const PAD_BOTTOM = 28;

export function PerformanceChart() {
  const [range, setRange] = useState<Range>("6M");
  const series = performance[range];

  const values = series.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;

  const innerW = W - PAD_X * 2;
  const innerH = H - PAD_TOP - PAD_BOTTOM;

  const points = series.map((p, i) => {
    const x = PAD_X + (i / (series.length - 1)) * innerW;
    const y = PAD_TOP + (1 - (p.value - min) / span) * innerH;
    return { x, y, ...p };
  });

  const linePath = points
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");

  const areaPath =
    `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${H - PAD_BOTTOM}` +
    ` L ${points[0].x.toFixed(1)} ${H - PAD_BOTTOM} Z`;

  const first = series[0].value;
  const last = series[series.length - 1].value;
  const periodGain = last - first;
  const periodGainPct = (periodGain / first) * 100;

  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-ink">Portfolio Performance</h3>
          <p className="mt-1 text-2xl font-bold text-ink">{formatPKR(last)}</p>
          <p className={`mt-0.5 text-sm font-medium ${changeColor(periodGain)}`}>
            {formatPct(periodGainPct)} · {formatPKR(Math.abs(periodGain))} this period
          </p>
        </div>

        <div className="flex rounded-xl bg-slate-100 p-1">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                range === r
                  ? "bg-surface text-brand-700 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-56 w-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="perfFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f7a43" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0f7a43" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* horizontal gridlines */}
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = PAD_TOP + t * innerH;
            return (
              <line
                key={t}
                x1={PAD_X}
                y1={y}
                x2={W - PAD_X}
                y2={y}
                stroke="#e2e8f0"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}

          <path d={areaPath} fill="url(#perfFill)" />
          <path
            d={linePath}
            fill="none"
            stroke="#0f7a43"
            strokeWidth={2.5}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* end marker */}
          <circle
            cx={points[points.length - 1].x}
            cy={points[points.length - 1].y}
            r={4}
            fill="#0f7a43"
            stroke="#fff"
            strokeWidth={2}
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="mt-2 flex justify-between px-1 text-[11px] text-slate-400">
          {series.map((p, i) => (
            <span key={i}>{p.label}</span>
          ))}
        </div>
      </div>
    </Card>
  );
}
