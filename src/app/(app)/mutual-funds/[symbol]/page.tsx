import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardHeader, Badge } from "@/components/ui/Card";
import { AreaChart } from "@/components/AreaChart";
import { fundUniverse, fundMap } from "@/lib/data";
import { synthSeries } from "@/lib/series";
import { formatNumber, formatPct, formatMarketCap, changeColor } from "@/lib/format";

export function generateStaticParams() {
  return fundUniverse.map((f) => ({ symbol: f.symbol }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ symbol: string }>;
}) {
  const { symbol } = await params;
  const f = fundMap[symbol];
  return { title: f ? `${f.name} · Sarmaya` : "Fund · Sarmaya" };
}

const allocationFor = (category: string): { label: string; pct: number }[] => {
  const c = category.toLowerCase();
  if (c.includes("money market"))
    return [
      { label: "T-Bills", pct: 62 },
      { label: "Bank Deposits", pct: 26 },
      { label: "Cash & Equivalents", pct: 12 },
    ];
  if (c.includes("income"))
    return [
      { label: "TFCs / Sukuk", pct: 48 },
      { label: "Govt Securities", pct: 34 },
      { label: "Cash & Equivalents", pct: 18 },
    ];
  return [
    { label: "Equities", pct: 88 },
    { label: "Cash & Equivalents", pct: 9 },
    { label: "Others", pct: 3 },
  ];
};

export default async function FundDetailPage({
  params,
}: {
  params: Promise<{ symbol: string }>;
}) {
  const { symbol } = await params;
  const f = fundMap[symbol];
  if (!f) notFound();

  const start = f.nav / (1 + f.return1Y / 100);
  const series = synthSeries(f.symbol, start, f.nav, 28, 0.025);

  const trailing = [
    { label: "1 Month", value: f.return1Y * 0.09 },
    { label: "3 Months", value: f.return1Y * 0.27 },
    { label: "6 Months", value: f.return1Y * 0.55 },
    { label: "1 Year", value: f.return1Y },
    { label: "3 Years", value: f.return3Y },
  ];

  const allocation = allocationFor(f.category);
  const stats = [
    { label: "NAV", value: formatNumber(f.nav, 2) },
    { label: "AUM", value: formatMarketCap(f.aum) },
    { label: "Risk", value: f.risk },
    { label: "Expense Ratio", value: `${f.expenseRatio.toFixed(1)}%` },
    { label: "Category", value: f.category },
    { label: "1Y Return", value: formatPct(f.return1Y) },
  ];

  return (
    <>
      <PageHeader
        title={`${f.name} (${f.symbol})`}
        subtitle={`${f.category} Fund`}
        crumbs={[
          { label: "Mutual Funds", href: "/mutual-funds" },
          { label: f.symbol },
        ]}
        action={
          <Link
            href="/mutual-funds/compare"
            className="rounded-xl border border-slate-200 bg-surface px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
          >
            Compare Funds
          </Link>
        }
      />

      <div className="space-y-6">
        <Card className="p-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-3xl font-bold text-ink">{formatNumber(f.nav, 4)}</p>
              <p className={`mt-1 text-sm font-semibold ${changeColor(f.changePct)}`}>
                {formatPct(f.changePct)} today · {formatPct(f.return1Y)} 1Y
              </p>
            </div>
            <Badge tone={f.risk === "Low" ? "positive" : f.risk === "High" ? "negative" : "warning"}>
              {f.risk} risk
            </Badge>
          </div>
          <div className="mt-4">
            <AreaChart data={series} color="#0f7a43" labels={["1Y ago", "", "", "", "", "Now"]} />
          </div>
        </Card>

        <Card>
          <CardHeader title="Fund Facts" />
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-b-2xl bg-slate-100 sm:grid-cols-3">
            {stats.map((st) => (
              <div key={st.label} className="bg-surface p-4">
                <p className="text-xs text-slate-500">{st.label}</p>
                <p className="mt-1 text-sm font-bold text-ink">{st.value}</p>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader title="Trailing Returns" />
            <ul className="divide-y divide-slate-50">
              {trailing.map((t) => (
                <li key={t.label} className="flex items-center justify-between px-5 py-3">
                  <span className="text-sm text-slate-600">{t.label}</span>
                  <span className={`text-sm font-semibold tabular-nums ${changeColor(t.value)}`}>
                    {formatPct(t.value)}
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardHeader title="Asset Allocation" />
            <ul className="space-y-4 p-5">
              {allocation.map((a) => (
                <li key={a.label}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="text-slate-600">{a.label}</span>
                    <span className="font-semibold tabular-nums text-ink">{a.pct}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-brand-500" style={{ width: `${a.pct}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Card className="p-5">
          <h3 className="text-sm font-semibold text-ink">About {f.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {f.name} is a {f.risk.toLowerCase()}-risk {f.category.toLowerCase()} fund
            with {formatMarketCap(f.aum)} in assets under management and an expense
            ratio of {f.expenseRatio.toFixed(1)}%. It has returned{" "}
            {formatPct(f.return1Y)} over the past year. Figures are illustrative
            placeholders for this demo.
          </p>
        </Card>
      </div>
    </>
  );
}
