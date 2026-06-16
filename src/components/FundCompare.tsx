"use client";

import { CompareTool, type CompareMetric } from "./CompareTool";
import { fundUniverse, type FundRow } from "@/lib/data";
import { formatNumber, formatPct, formatMarketCap } from "@/lib/format";

const metrics: CompareMetric<FundRow>[] = [
  { label: "NAV", render: (r) => formatNumber(r.nav, 2) },
  {
    label: "Day Change",
    render: (r) => formatPct(r.changePct),
    tone: (r) => (r.changePct >= 0 ? "positive" : "negative"),
  },
  { label: "Category", render: (r) => r.category },
  {
    label: "1-Year Return",
    render: (r) => formatPct(r.return1Y),
    tone: (r) => (r.return1Y >= 0 ? "positive" : "negative"),
  },
  {
    label: "3-Year Return",
    render: (r) => formatPct(r.return3Y),
    tone: (r) => (r.return3Y >= 0 ? "positive" : "negative"),
  },
  { label: "AUM", render: (r) => formatMarketCap(r.aum) },
  { label: "Risk", render: (r) => r.risk },
  { label: "Expense Ratio", render: (r) => `${r.expenseRatio.toFixed(1)}%` },
];

export function FundCompare() {
  return <CompareTool items={fundUniverse} metrics={metrics} hrefBase="/mutual-funds" />;
}
