"use client";

import { ScreenerTable, type ScreenerColumn } from "./ScreenerTable";
import { fundUniverse, type FundRow } from "@/lib/data";
import { formatNumber, formatPct, formatMarketCap } from "@/lib/format";

const columns: ScreenerColumn<FundRow>[] = [
  { key: "nav", label: "NAV", numeric: true, render: (r) => formatNumber(r.nav, 2) },
  {
    key: "changePct",
    label: "Change",
    numeric: true,
    render: (r) => formatPct(r.changePct),
    tone: (r) => (r.changePct >= 0 ? "positive" : "negative"),
  },
  {
    key: "return1Y",
    label: "1Y Return",
    numeric: true,
    render: (r) => formatPct(r.return1Y),
    tone: (r) => (r.return1Y >= 0 ? "positive" : "negative"),
  },
  {
    key: "return3Y",
    label: "3Y Return",
    numeric: true,
    render: (r) => formatPct(r.return3Y),
    tone: (r) => (r.return3Y >= 0 ? "positive" : "negative"),
  },
  { key: "aum", label: "AUM", numeric: true, render: (r) => formatMarketCap(r.aum) },
  { key: "risk", label: "Risk", render: (r) => r.risk },
  { key: "expenseRatio", label: "Expense", numeric: true, render: (r) => `${r.expenseRatio.toFixed(1)}%` },
];

export function FundScreener() {
  return (
    <ScreenerTable
      rows={fundUniverse}
      columns={columns}
      categoryKey="category"
      categoryLabel="Categories"
      hrefBase="/mutual-funds"
      nameHeader="Fund"
      initialSort="return1Y"
    />
  );
}
