"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Card } from "./ui/Card";
import { SearchIcon, ChevronDownIcon } from "./icons";

export interface ScreenerColumn<T> {
  key: keyof T & string;
  label: string;
  numeric?: boolean;
  render: (row: T) => string;
  tone?: (row: T) => "positive" | "negative" | undefined;
}

const toneClass = (t?: "positive" | "negative") =>
  t === "positive" ? "text-emerald-600" : t === "negative" ? "text-rose-600" : "text-ink";

export function ScreenerTable<T extends { symbol: string; name: string }>({
  rows,
  columns,
  categoryKey,
  categoryLabel = "Category",
  hrefBase,
  nameHeader = "Name",
  initialSort,
}: {
  rows: T[];
  columns: ScreenerColumn<T>[];
  categoryKey?: keyof T & string;
  categoryLabel?: string;
  hrefBase?: string;
  nameHeader?: string;
  initialSort?: keyof T & string;
}) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [sortKey, setSortKey] = useState<string>(initialSort ?? "symbol");
  const [dir, setDir] = useState<"asc" | "desc">("desc");

  const categories = categoryKey
    ? ["All", ...Array.from(new Set(rows.map((r) => String(r[categoryKey])))).sort()]
    : [];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = rows.filter(
      (r) =>
        (cat === "All" || !categoryKey || String(r[categoryKey]) === cat) &&
        (q === "" ||
          r.symbol.toLowerCase().includes(q) ||
          r.name.toLowerCase().includes(q))
    );
    out.sort((a, b) => {
      const av = a[sortKey as keyof T];
      const bv = b[sortKey as keyof T];
      const cmp =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv));
      return dir === "asc" ? cmp : -cmp;
    });
    return out;
  }, [rows, query, cat, sortKey, dir, categoryKey]);

  const toggleSort = (key: string) => {
    if (sortKey === key) setDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setDir("desc");
    }
  };

  const SortArrow = ({ active }: { active: boolean }) => (
    <ChevronDownIcon
      className={`inline h-3.5 w-3.5 transition-transform ${
        active ? "text-brand-600" : "text-slate-300"
      } ${active && dir === "asc" ? "rotate-180" : ""}`}
    />
  );

  return (
    <Card>
      {/* Controls */}
      <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or symbol…"
            className="w-full rounded-xl border border-slate-200 bg-app py-2 pl-9 pr-3 text-sm text-ink placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </div>
        {categoryKey ? (
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className="rounded-xl border border-slate-200 bg-surface px-3 py-2 text-sm text-ink focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            aria-label={categoryLabel}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "All" ? `All ${categoryLabel}` : c}
              </option>
            ))}
          </select>
        ) : null}
        <span className="text-xs text-slate-400">{filtered.length} results</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left">
          <thead>
            <tr className="border-b border-slate-100 text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="px-5 py-3">
                <button
                  onClick={() => toggleSort("symbol")}
                  className="font-medium hover:text-slate-600"
                >
                  {nameHeader} <SortArrow active={sortKey === "symbol"} />
                </button>
              </th>
              {columns.map((c) => (
                <th key={c.key} className="px-5 py-3 text-right">
                  <button
                    onClick={() => toggleSort(c.key)}
                    className="font-medium hover:text-slate-600"
                  >
                    {c.label} <SortArrow active={sortKey === c.key} />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map((row) => (
              <tr key={row.symbol} className="transition-colors hover:bg-slate-50/60">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-xs font-bold text-brand-700">
                      {row.symbol.slice(0, 3)}
                    </span>
                    <div className="min-w-0">
                      {hrefBase ? (
                        <Link
                          href={`${hrefBase}/${row.symbol}`}
                          className="truncate text-sm font-semibold text-ink hover:text-brand-700"
                        >
                          {row.name}
                        </Link>
                      ) : (
                        <p className="truncate text-sm font-semibold text-ink">
                          {row.name}
                        </p>
                      )}
                      <p className="text-xs text-slate-400">
                        {row.symbol}
                        {categoryKey ? ` · ${String(row[categoryKey])}` : ""}
                      </p>
                    </div>
                  </div>
                </td>
                {columns.map((c) => (
                  <td
                    key={c.key}
                    className={`px-5 py-3.5 text-right text-sm font-medium tabular-nums ${toneClass(
                      c.tone?.(row)
                    )}`}
                  >
                    {c.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
