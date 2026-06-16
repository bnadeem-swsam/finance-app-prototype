"use client";

import { ScreenerTable, type ScreenerColumn } from "./ScreenerTable";
import { stockUniverse, type StockRow } from "@/lib/data";
import { formatPKR, formatPct, formatNumber, formatMarketCap } from "@/lib/format";

const columns: ScreenerColumn<StockRow>[] = [
  { key: "price", label: "Price", numeric: true, render: (r) => formatPKR(r.price, 2) },
  {
    key: "changePct",
    label: "Change",
    numeric: true,
    render: (r) => formatPct(r.changePct),
    tone: (r) => (r.changePct >= 0 ? "positive" : "negative"),
  },
  { key: "marketCap", label: "Mkt Cap", numeric: true, render: (r) => formatMarketCap(r.marketCap) },
  { key: "pe", label: "P/E", numeric: true, render: (r) => (r.pe > 0 ? formatNumber(r.pe, 2) : "—") },
  {
    key: "dividendYield",
    label: "Div Yield",
    numeric: true,
    render: (r) => `${r.dividendYield.toFixed(1)}%`,
  },
  {
    key: "week52ChangePct",
    label: "52W %",
    numeric: true,
    render: (r) => formatPct(r.week52ChangePct),
    tone: (r) => (r.week52ChangePct >= 0 ? "positive" : "negative"),
  },
  { key: "avgVolume", label: "Avg Vol (K)", numeric: true, render: (r) => formatNumber(r.avgVolume) },
];

export function StockScreener() {
  return (
    <ScreenerTable
      rows={stockUniverse}
      columns={columns}
      categoryKey="sector"
      categoryLabel="Sectors"
      hrefBase="/stocks"
      nameHeader="Company"
      initialSort="marketCap"
    />
  );
}
