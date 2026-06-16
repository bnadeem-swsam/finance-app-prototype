import type { ReactNode } from "react";
import { ArrowUpIcon, ArrowDownIcon } from "./icons";

export function StatCard({
  label,
  value,
  changePct,
  changeLabel,
  icon,
  accent = false,
}: {
  label: string;
  value: string;
  changePct?: number;
  changeLabel?: string;
  icon?: ReactNode;
  accent?: boolean;
}) {
  const up = (changePct ?? 0) >= 0;

  return (
    <div
      className={`rounded-2xl border p-5 shadow-sm ${
        accent
          ? "border-transparent bg-gradient-to-br from-brand-600 to-brand-800 text-white"
          : "border-slate-200/80 bg-surface text-ink"
      }`}
    >
      <div className="flex items-center justify-between">
        <p
          className={`text-sm font-medium ${
            accent ? "text-brand-100" : "text-slate-500"
          }`}
        >
          {label}
        </p>
        {icon ? (
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-xl ${
              accent ? "bg-white/15 text-white" : "bg-brand-50 text-brand-600"
            }`}
          >
            {icon}
          </span>
        ) : null}
      </div>

      <p className="mt-3 text-2xl font-bold tracking-tight">{value}</p>

      {changePct !== undefined ? (
        <div className="mt-2 flex items-center gap-1.5 text-sm">
          <span
            className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-semibold ${
              accent
                ? "bg-white/15 text-white"
                : up
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-rose-50 text-rose-700"
            }`}
          >
            {up ? (
              <ArrowUpIcon className="h-3.5 w-3.5" />
            ) : (
              <ArrowDownIcon className="h-3.5 w-3.5" />
            )}
            {Math.abs(changePct).toFixed(2)}%
          </span>
          {changeLabel ? (
            <span className={accent ? "text-brand-100" : "text-slate-500"}>
              {changeLabel}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
