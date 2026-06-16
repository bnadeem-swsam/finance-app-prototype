import { PageHeader } from "@/components/PageHeader";
import { MarketIndices, MarketTable } from "@/components/Markets";
import { MoversCard } from "@/components/MoversCard";
import { NewsCard } from "@/components/NewsCard";
import {
  topStocks,
  topFunds,
  commodities,
  forex,
  topGainers,
  topLosers,
} from "@/lib/data";

export const metadata = { title: "Markets · Sarmaya" };

export default function MarketsPage() {
  return (
    <>
      <PageHeader title="Markets" subtitle="Pakistan Stock Exchange & mutual funds" />

      <div className="space-y-6">
        <MarketIndices />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <MarketTable title="Stocks" subtitle="Most active on PSX" rows={topStocks} />
          <MarketTable
            title="Mutual Funds"
            subtitle="Top performing funds"
            rows={topFunds}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <MoversCard gainers={topGainers} losers={topLosers} />
          <NewsCard limit={6} />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <MarketTable
            title="Commodities"
            subtitle="Metals & energy"
            rows={commodities}
            unit=""
          />
          <MarketTable
            title="Forex"
            subtitle="PKR exchange rates"
            rows={forex}
            unit=""
          />
        </div>
      </div>
    </>
  );
}
