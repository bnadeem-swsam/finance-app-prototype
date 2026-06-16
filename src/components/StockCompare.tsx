"use client";

import { CompareTool, type CompareMetric } from "./CompareTool";
import { stockUniverse, type StockRow } from "@/lib/data";
import { formatPKR, formatPct, formatNumber, formatMarketCap } from "@/lib/format";

const metrics: CompareMetric<StockRow>[] = [
  { label: "Price", render: (r) => formatPKR(r.price, 2) },
  {
    label: "Day Change",
    render: (r) => formatPct(r.changePct),
    tone: (r) => (r.changePct >= 0 ? "positive" : "negative"),
  },
  { label: "Market Cap", render: (r) => formatMarketCap(r.marketCap) },
  { label: "P/E", render: (r) => (r.pe > 0 ? formatNumber(r.pe, 2) : "—") },
  { label: "EPS", render: (r) => formatPKR(r.eps, 2) },
  { label: "Dividend Yield", render: (r) => `${r.dividendYield.toFixed(1)}%` },
  {
    label: "52-Week Change",
    render: (r) => formatPct(r.week52ChangePct),
    tone: (r) => (r.week52ChangePct >= 0 ? "positive" : "negative"),
  },
  { label: "52-Week High", render: (r) => formatPKR(r.high52, 2) },
  { label: "52-Week Low", render: (r) => formatPKR(r.low52, 2) },
  { label: "Sector", render: (r) => r.sector },
];

export function StockCompare() {
  return <CompareTool items={stockUniverse} metrics={metrics} hrefBase="/stocks" />;
}
