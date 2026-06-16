import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { InsightsStrip } from "@/components/InsightsStrip";
import { PerformanceChart } from "@/components/PerformanceChart";
import { AllocationCard } from "@/components/AllocationCard";
import { HoldingsTable } from "@/components/HoldingsTable";
import { TransactionsTable } from "@/components/TransactionsTable";
import { GoalsCard } from "@/components/GoalsCard";
import { MoversCard } from "@/components/MoversCard";
import { NewsCard } from "@/components/NewsCard";
import { DividendIncomeCard } from "@/components/DividendIncomeCard";
import { SIPCard } from "@/components/SIPCard";
import { MarketTable } from "@/components/Markets";
import { RatiosTable } from "@/components/RatiosTable";
import { Ticker } from "@/components/Ticker";
import { HeroCarousel } from "@/components/HeroCarousel";
import { TrainingsSection } from "@/components/TrainingsSection";
import { RatesGrid } from "@/components/RatesGrid";
import { WalletIcon, ChartIcon, ArrowUpIcon } from "@/components/icons";
import {
  portfolio,
  topGainers,
  topLosers,
  watchlist,
  fxRates,
  commodityRates,
} from "@/lib/data";
import { formatPKR } from "@/lib/format";

export default function OverviewPage() {
  return (
    <>
      {/* Full-bleed scrolling ticker at the very top (breaks out of main padding) */}
      <div className="-mx-4 -mt-6 sm:-mx-6 lg:-mx-8">
        <Ticker />
      </div>

      {/* Main hero header */}
      <div className="my-6">
        <HeroCarousel />
      </div>

      <PageHeader title="Overview" subtitle="Welcome back, Bilal" />

      <div className="space-y-6">
        {/* Summary stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Portfolio Value"
            value={formatPKR(portfolio.totalValue)}
            changePct={portfolio.todayChangePct}
            changeLabel="today"
            icon={<WalletIcon className="h-5 w-5" />}
            accent
          />
          <StatCard
            label="Total Returns"
            value={formatPKR(portfolio.totalGain)}
            changePct={portfolio.totalGainPct}
            changeLabel="all time"
            icon={<ArrowUpIcon className="h-5 w-5" />}
          />
          <StatCard
            label="Invested Amount"
            value={formatPKR(portfolio.investedAmount)}
            icon={<ChartIcon className="h-5 w-5" />}
          />
          <StatCard
            label="Available Cash"
            value={formatPKR(portfolio.availableCash)}
            icon={<WalletIcon className="h-5 w-5" />}
          />
        </div>

        {/* Quick insights */}
        <InsightsStrip />

        {/* Performance + allocation */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <PerformanceChart />
          </div>
          <AllocationCard />
        </div>

        {/* Holdings + movers */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <HoldingsTable limit={6} />
          </div>
          <MoversCard gainers={topGainers} losers={topLosers} />
        </div>

        {/* Income + goals + recurring */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
          <DividendIncomeCard />
          <GoalsCard />
          <SIPCard />
        </div>

        {/* News + watchlist */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <NewsCard limit={5} />
          </div>
          <MarketTable
            title="Watchlist"
            subtitle="Symbols you follow"
            rows={watchlist}
          />
        </div>

        {/* Transactions */}
        <TransactionsTable limit={8} />

        {/* Trainings */}
        <TrainingsSection />

        {/* Ratios */}
        <RatiosTable />

        {/* Forex & Commodities rates */}
        <RatesGrid title="Forex" subtitle="PKR exchange rates" items={fxRates} />
        <RatesGrid
          title="Commodities"
          subtitle="Metals (PKR)"
          items={commodityRates}
        />
      </div>
    </>
  );
}
