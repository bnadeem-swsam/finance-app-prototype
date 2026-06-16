import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardHeader, Badge } from "@/components/ui/Card";
import { payouts, type Payout } from "@/lib/data";

export const metadata = { title: "Payouts · Sarmaya" };

const typeTone: Record<Payout["type"], "positive" | "brand" | "warning"> = {
  "Cash Dividend": "positive",
  Bonus: "brand",
  Right: "warning",
};

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function PayoutsPage() {
  return (
    <>
      <PageHeader
        title="Payouts & Announcements"
        subtitle="Upcoming dividends, bonus shares and rights on the PSX"
        crumbs={[{ label: "Markets" }, { label: "Payouts" }]}
      />

      <Card>
        <CardHeader title="Corporate Actions" subtitle={`${payouts.length} announcements`} />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-medium uppercase tracking-wide text-slate-400">
                <th className="px-5 py-3">Company</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Entitlement</th>
                <th className="px-5 py-3">Announced</th>
                <th className="px-5 py-3">Ex-Date</th>
                <th className="px-5 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {payouts.map((p) => (
                <tr key={`${p.symbol}-${p.exDate}`} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3.5">
                    <Link
                      href={`/stocks/${p.symbol}`}
                      className="text-sm font-semibold text-ink hover:text-brand-700"
                    >
                      {p.name}
                    </Link>
                    <p className="text-xs text-slate-400">{p.symbol}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge tone={typeTone[p.type]}>{p.type}</Badge>
                  </td>
                  <td className="px-5 py-3.5 text-sm font-medium text-ink">{p.ratio}</td>
                  <td className="px-5 py-3.5 text-sm text-slate-500">{fmt(p.announced)}</td>
                  <td className="px-5 py-3.5 text-sm text-slate-500">{fmt(p.exDate)}</td>
                  <td className="px-5 py-3.5 text-right">
                    <Badge tone={p.status === "Upcoming" ? "warning" : "neutral"}>
                      {p.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
