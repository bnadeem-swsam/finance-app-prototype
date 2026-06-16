"use client";

import { useState } from "react";
import Link from "next/link";
import { Card } from "./ui/Card";
import { PlusIcon, CloseIcon } from "./icons";

export interface CompareMetric<T> {
  label: string;
  render: (r: T) => string;
  tone?: (r: T) => "positive" | "negative" | undefined;
}

const toneClass = (t?: "positive" | "negative") =>
  t === "positive" ? "text-emerald-600" : t === "negative" ? "text-rose-600" : "text-ink";

export function CompareTool<T extends { symbol: string; name: string }>({
  items,
  metrics,
  hrefBase,
  max = 3,
}: {
  items: T[];
  metrics: CompareMetric<T>[];
  hrefBase?: string;
  max?: number;
}) {
  const [selected, setSelected] = useState<string[]>(
    items.slice(0, 2).map((i) => i.symbol)
  );

  const map = Object.fromEntries(items.map((i) => [i.symbol, i])) as Record<string, T>;
  const chosen = selected.map((s) => map[s]).filter(Boolean);

  const setSlot = (idx: number, sym: string) =>
    setSelected((s) => s.map((v, i) => (i === idx ? sym : v)));
  const addSlot = () => {
    const avail = items.find((i) => !selected.includes(i.symbol));
    if (avail) setSelected((s) => [...s, avail.symbol]);
  };
  const removeSlot = (idx: number) =>
    setSelected((s) => (s.length > 1 ? s.filter((_, i) => i !== idx) : s));

  return (
    <div className="space-y-4">
      {/* Selectors */}
      <div className="flex flex-wrap items-center gap-3">
        {selected.map((sym, idx) => (
          <div
            key={idx}
            className="flex items-center gap-1 rounded-xl border border-slate-200 bg-surface pl-1 pr-1.5 shadow-sm"
          >
            <select
              value={sym}
              onChange={(e) => setSlot(idx, e.target.value)}
              className="rounded-lg bg-transparent px-2 py-2 text-sm font-medium text-ink focus:outline-none"
            >
              {items.map((i) => (
                <option key={i.symbol} value={i.symbol}>
                  {i.symbol} — {i.name}
                </option>
              ))}
            </select>
            {selected.length > 1 ? (
              <button
                onClick={() => removeSlot(idx)}
                aria-label="Remove"
                className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-rose-600"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        ))}
        {selected.length < max && selected.length < items.length ? (
          <button
            onClick={addSlot}
            className="flex items-center gap-1 rounded-xl border border-dashed border-slate-300 px-3 py-2 text-sm font-medium text-slate-500 hover:border-brand-300 hover:text-brand-700"
          >
            <PlusIcon className="h-4 w-4" />
            Add
          </button>
        ) : null}
      </div>

      {/* Comparison table */}
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="px-5 py-4 text-xs font-medium uppercase tracking-wide text-slate-400">
                Metric
              </th>
              {chosen.map((c) => (
                <th key={c.symbol} className="px-5 py-4 text-right">
                  {hrefBase ? (
                    <Link
                      href={`${hrefBase}/${c.symbol}`}
                      className="text-sm font-bold text-ink hover:text-brand-700"
                    >
                      {c.symbol}
                    </Link>
                  ) : (
                    <span className="text-sm font-bold text-ink">{c.symbol}</span>
                  )}
                  <p className="text-xs font-normal text-slate-400">{c.name}</p>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {metrics.map((m) => (
              <tr key={m.label} className="hover:bg-slate-50/60">
                <td className="px-5 py-3 text-sm text-slate-500">{m.label}</td>
                {chosen.map((c) => (
                  <td
                    key={c.symbol}
                    className={`px-5 py-3 text-right text-sm font-medium tabular-nums ${toneClass(
                      m.tone?.(c)
                    )}`}
                  >
                    {m.render(c)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
