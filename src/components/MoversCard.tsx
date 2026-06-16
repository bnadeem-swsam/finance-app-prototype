"use client";

import { useState } from "react";
import { Card } from "./ui/Card";
import { ArrowUpIcon, ArrowDownIcon } from "./icons";
import type { MarketRow } from "@/lib/data";
import { formatNumber, formatPct, changeColor } from "@/lib/format";

export function MoversCard({
  gainers,
  losers,
}: {
  gainers: MarketRow[];
  losers: MarketRow[];
}) {
  const [tab, setTab] = useState<"gainers" | "losers">("gainers");
  const rows = tab === "gainers" ? gainers : losers;

  return (
    <Card>
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <h3 className="text-sm font-semibold text-ink">Top Movers</h3>
        <div className="flex rounded-lg bg-slate-100 p-0.5">
          <button
            onClick={() => setTab("gainers")}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
              tab === "gainers"
                ? "bg-surface text-emerald-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Gainers
          </button>
          <button
            onClick={() => setTab("losers")}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
              tab === "losers"
                ? "bg-surface text-rose-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Losers
          </button>
        </div>
      </div>

      <ul className="divide-y divide-slate-50">
        {rows.map((r) => {
          const up = r.changePct >= 0;
          return (
            <li
              key={r.symbol}
              className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-slate-50/60"
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                  up
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-rose-50 text-rose-700"
                }`}
              >
                {up ? (
                  <ArrowUpIcon className="h-4 w-4" />
                ) : (
                  <ArrowDownIcon className="h-4 w-4" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">
                  {r.symbol}
                </p>
                <p className="truncate text-xs text-slate-400">{r.name}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold tabular-nums text-ink">
                  {formatNumber(r.price, 2)}
                </p>
                <p
                  className={`text-xs font-semibold tabular-nums ${changeColor(
                    r.changePct
                  )}`}
                >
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
