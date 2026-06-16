import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardHeader, Badge } from "@/components/ui/Card";
import { MarketIndices, MarketTable } from "@/components/Markets";
import { MoversCard } from "@/components/MoversCard";
import { NewsCard } from "@/components/NewsCard";
import {
  topGainers,
  topLosers,
  watchlist,
  topFunds,
  articles,
} from "@/lib/data";

export const metadata = { title: "Explore · Sarmaya" };

export default function ExplorePage() {
  return (
    <>
      <PageHeader title="Explore" subtitle="News, ideas & what's moving" />

      <div className="space-y-6">
        <MarketIndices />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <NewsCard />
          </div>
          <MarketTable
            title="Watchlist"
            subtitle="Symbols you follow"
            rows={watchlist}
          />
        </div>

        <Card>
          <CardHeader
            title="Articles & Guides"
            subtitle="Learn from the Sarmaya desk"
            action={
              <Link
                href="/trainings"
                className="text-xs font-semibold text-brand-600 hover:text-brand-700"
              >
                Browse trainings
              </Link>
            }
          />
          <ul className="grid grid-cols-1 divide-y divide-slate-50 sm:grid-cols-2 sm:divide-y-0">
            {articles.map((a) => (
              <li
                key={a.id}
                className="flex cursor-pointer flex-col gap-1.5 px-5 py-3.5 transition-colors hover:bg-slate-50/60"
              >
                <div className="flex items-center gap-2">
                  <Badge tone="brand">{a.category}</Badge>
                  <span className="text-xs text-slate-400">
                    {a.author} · {a.readTime}
                  </span>
                </div>
                <p className="text-sm font-medium leading-snug text-ink">{a.title}</p>
              </li>
            ))}
          </ul>
        </Card>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <MoversCard gainers={topGainers} losers={topLosers} />
          <MarketTable
            title="Funds to Explore"
            subtitle="Popular with investors"
            rows={topFunds}
          />
        </div>
      </div>
    </>
  );
}
