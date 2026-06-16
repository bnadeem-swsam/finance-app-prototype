import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardHeader, Badge } from "@/components/ui/Card";
import { AreaChart } from "@/components/AreaChart";
import { ArrowUpIcon, ArrowDownIcon } from "@/components/icons";
import { RatiosTable } from "@/components/RatiosTable";
import { stockUniverse, stockMap } from "@/lib/data";
import { synthSeries } from "@/lib/series";
import {
  formatPKR,
  formatPct,
  formatNumber,
  formatMarketCap,
  changeColor,
} from "@/lib/format";

export function generateStaticParams() {
  return stockUniverse.map((s) => ({ symbol: s.symbol }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ symbol: string }>;
}) {
  const { symbol } = await params;
  const s = stockMap[symbol];
  return { title: s ? `${s.symbol} — ${s.name} · Sarmaya` : "Stock · Sarmaya" };
}

export default async function StockDetailPage({
  params,
}: {
  params: Promise<{ symbol: string }>;
}) {
  const { symbol } = await params;
  const s = stockMap[symbol];
  if (!s) notFound();

  const up = s.changePct >= 0;
  const series = synthSeries(
    s.symbol,
    s.low52 + (s.price - s.low52) * 0.1,
    s.price,
    28,
    0.04
  );

  // Synthesised fundamentals (deterministic, illustrative only).
  const years = [2023, 2024, 2025, 2026];
  const latestRevenue = s.marketCap * 0.55; // million PKR
  const financials = years.map((y, i) => {
    const k = years.length - 1 - i;
    const revenue = latestRevenue * Math.pow(0.87, k);
    const profit = revenue * 0.18;
    const eps = s.eps * Math.pow(0.86, k);
    return { y, revenue, profit, eps };
  });

  const annualDps = (s.price * s.dividendYield) / 100;

  const stats: { label: string; value: string }[] = [
    { label: "Market Cap", value: formatMarketCap(s.marketCap) },
    { label: "P/E Ratio", value: s.pe > 0 ? formatNumber(s.pe, 2) : "N/A" },
    { label: "EPS", value: formatPKR(s.eps, 2) },
    { label: "Dividend Yield", value: `${s.dividendYield.toFixed(1)}%` },
    { label: "52-Week High", value: formatPKR(s.high52, 2) },
    { label: "52-Week Low", value: formatPKR(s.low52, 2) },
    { label: "Avg Volume", value: `${formatNumber(s.avgVolume)}K` },
    { label: "Sector", value: s.sector },
  ];

  return (
    <>
      <PageHeader
        title={`${s.name} (${s.symbol})`}
        subtitle={s.sector}
        crumbs={[
          { label: "Markets", href: "/stocks" },
          { label: "Stocks", href: "/stocks" },
          { label: s.symbol },
        ]}
        action={
          <div className="flex items-center gap-2">
            <Link
              href="/stocks/compare"
              className="rounded-xl border border-slate-200 bg-surface px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
            >
              Compare
            </Link>
            <button className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
              + Watchlist
            </button>
          </div>
        }
      />

      <div className="space-y-6">
        {/* Price + chart */}
        <Card className="p-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-3xl font-bold text-ink">{formatPKR(s.price, 2)}</p>
              <p className={`mt-1 flex items-center gap-1 text-sm font-semibold ${changeColor(s.changePct)}`}>
                {up ? <ArrowUpIcon className="h-4 w-4" /> : <ArrowDownIcon className="h-4 w-4" />}
                {formatPct(s.changePct)} today · {formatPct(s.week52ChangePct)} 1Y
              </p>
            </div>
            <Badge tone={up ? "positive" : "negative"}>
              {up ? "Bullish" : "Bearish"} trend
            </Badge>
          </div>
          <div className="mt-4">
            <AreaChart
              data={series}
              color={s.week52ChangePct >= 0 ? "#16a34a" : "#dc2626"}
              labels={["Jul", "Sep", "Nov", "Jan", "Mar", "Now"]}
            />
          </div>
        </Card>

        {/* Key stats */}
        <Card>
          <CardHeader title="Key Statistics" />
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-b-2xl bg-slate-100 sm:grid-cols-4">
            {stats.map((st) => (
              <div key={st.label} className="bg-surface p-4">
                <p className="text-xs text-slate-500">{st.label}</p>
                <p className="mt-1 text-sm font-bold text-ink">{st.value}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Financials + dividends */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader title="Financials" subtitle="Annual, illustrative (SAR mn except EPS)" />
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] text-left">
                <thead>
                  <tr className="border-b border-slate-100 text-xs font-medium uppercase tracking-wide text-slate-400">
                    <th className="px-5 py-3">Year</th>
                    <th className="px-5 py-3 text-right">Revenue</th>
                    <th className="px-5 py-3 text-right">Net Profit</th>
                    <th className="px-5 py-3 text-right">EPS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {financials.map((f) => (
                    <tr key={f.y} className="hover:bg-slate-50/60">
                      <td className="px-5 py-3 text-sm font-medium text-ink">{f.y}</td>
                      <td className="px-5 py-3 text-right text-sm tabular-nums text-slate-600">
                        {formatNumber(f.revenue)}
                      </td>
                      <td className="px-5 py-3 text-right text-sm tabular-nums text-slate-600">
                        {formatNumber(f.profit)}
                      </td>
                      <td className="px-5 py-3 text-right text-sm tabular-nums text-slate-600">
                        {formatPKR(f.eps, 2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card>
            <CardHeader title="Dividends" subtitle="Per share, last 3 years" />
            <ul className="space-y-3 p-5">
              {[0, 1, 2].map((k) => (
                <li key={k} className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">{2026 - k}</span>
                  <span className="font-semibold tabular-nums text-ink">
                    {formatPKR(annualDps * Math.pow(0.9, k), 2)}
                  </span>
                </li>
              ))}
              <li className="flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
                <span className="text-slate-500">Current yield</span>
                <span className="font-bold text-brand-700">{s.dividendYield.toFixed(1)}%</span>
              </li>
            </ul>
          </Card>
        </div>

        {/* Ratios */}
        <RatiosTable />

        {/* About */}
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-ink">About {s.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {s.name} ({s.symbol}) is a Pakistan Stock Exchange–listed company in
            the {s.sector} sector, with a market capitalisation of{" "}
            {formatMarketCap(s.marketCap)}. Over the last year the stock is{" "}
            {s.week52ChangePct >= 0 ? "up" : "down"} {formatPct(s.week52ChangePct)},
            trading between {formatPKR(s.low52, 2)} and {formatPKR(s.high52, 2)}.
            Figures shown here are illustrative placeholders for this demo.
          </p>
        </Card>
      </div>
    </>
  );
}
