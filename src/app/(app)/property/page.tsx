import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/Card";
import { BuildingIcon } from "@/components/icons";
import { property, type Property } from "@/lib/data";
import { formatCompactPKR } from "@/lib/format";

export const metadata = { title: "Property · Sarmaya" };

const statusTone: Record<Property["status"], "positive" | "warning" | "neutral"> = {
  Selling: "positive",
  "Pre-launch": "warning",
  Ready: "neutral",
};

export default function PropertyPage() {
  return (
    <>
      <PageHeader
        title="Property Projects"
        subtitle="Invest in vetted real-estate developments"
        crumbs={[{ label: "Explore" }, { label: "Property" }]}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {property.map((p) => (
          <div
            key={p.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-surface shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex h-36 items-center justify-center bg-gradient-to-br from-slate-700 to-slate-900 text-white">
              <BuildingIcon className="h-12 w-12 opacity-90" />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{p.type}</span>
                <Badge tone={statusTone[p.status]}>{p.status}</Badge>
              </div>
              <h3 className="mt-2 text-base font-semibold text-ink">{p.name}</h3>
              <p className="text-xs text-slate-500">
                {p.city} · {p.developer}
              </p>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <p className="text-xs text-slate-400">Starting from</p>
                  <p className="text-lg font-bold text-ink">{formatCompactPKR(p.priceFrom)}</p>
                </div>
                <button className="rounded-lg bg-brand-600 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-brand-700">
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
