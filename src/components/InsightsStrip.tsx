import type { ReactNode } from "react";
import { ArrowUpIcon, ArrowDownIcon, SparkleIcon, ShieldIcon } from "./icons";
import { holdings, portfolioInsights } from "@/lib/data";
import { formatPct, formatPKR } from "@/lib/format";

function Tile({
  icon,
  label,
  value,
  hint,
  tone = "neutral",
}: {
  icon: ReactNode;
  label: string;
  value: string;
  hint?: string;
  tone?: "neutral" | "positive" | "negative";
}) {
  const toneText =
    tone === "positive"
      ? "text-emerald-600"
      : tone === "negative"
        ? "text-rose-600"
        : "text-ink";
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-surface p-4 shadow-sm">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs text-slate-500">{label}</p>
        <p className={`truncate text-base font-bold ${toneText}`}>{value}</p>
        {hint ? <p className="truncate text-xs text-slate-400">{hint}</p> : null}
      </div>
    </div>
  );
}

export function InsightsStrip() {
  const best = [...holdings].sort((a, b) => b.gainPct - a.gainPct)[0];
  const worst = [...holdings].sort((a, b) => a.gainPct - b.gainPct)[0];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Tile
        icon={<ArrowUpIcon className="h-5 w-5" />}
        label="Best Performer"
        value={`${best.symbol} ${formatPct(best.gainPct)}`}
        hint={best.name}
        tone="positive"
      />
      <Tile
        icon={<ArrowDownIcon className="h-5 w-5" />}
        label="Worst Performer"
        value={`${worst.symbol} ${formatPct(worst.gainPct)}`}
        hint={worst.name}
        tone="negative"
      />
      <Tile
        icon={<SparkleIcon className="h-5 w-5" />}
        label="Dividend Yield"
        value={`${portfolioInsights.dividendYield}%`}
        hint={`~${formatPKR(portfolioInsights.monthlyIncome)} / month`}
      />
      <Tile
        icon={<ShieldIcon className="h-5 w-5" />}
        label="Risk Level"
        value={portfolioInsights.riskLevel}
        hint={`Diversification ${portfolioInsights.diversificationScore}/100`}
      />
    </div>
  );
}
