import { PageHeader } from "@/components/PageHeader";
import { ArrowUpIcon, ArrowDownIcon } from "@/components/icons";
import { economyIndicators } from "@/lib/data";

export const metadata = { title: "Economy · Sarmaya" };

export default function EconomyPage() {
  return (
    <>
      <PageHeader
        title="Economy & Macro"
        subtitle="Key indicators for Pakistan's economy"
        crumbs={[{ label: "Markets" }, { label: "Economy" }]}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {economyIndicators.map((ind) => (
          <div
            key={ind.label}
            className="rounded-2xl border border-slate-200/80 bg-surface p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-slate-500">{ind.label}</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-ink">{ind.value}</p>
            <div className="mt-2 flex items-center gap-1.5 text-xs">
              <span
                className={`inline-flex items-center gap-0.5 font-semibold ${
                  ind.trend === "up"
                    ? "text-emerald-600"
                    : ind.trend === "down"
                      ? "text-rose-600"
                      : "text-slate-500"
                }`}
              >
                {ind.trend === "up" ? (
                  <ArrowUpIcon className="h-3.5 w-3.5" />
                ) : ind.trend === "down" ? (
                  <ArrowDownIcon className="h-3.5 w-3.5" />
                ) : null}
                {ind.delta}
              </span>
              <span className="text-slate-400">· {ind.note}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs text-slate-400">
        Indicators are illustrative placeholders for this demo, not official data.
      </p>
    </>
  );
}
