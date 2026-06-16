import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { AllocationCard } from "@/components/AllocationCard";
import { SectorAllocationCard } from "@/components/SectorAllocationCard";
import { GoalsCard } from "@/components/GoalsCard";
import { DividendIncomeCard } from "@/components/DividendIncomeCard";
import { SIPCard } from "@/components/SIPCard";
import { HoldingsTable } from "@/components/HoldingsTable";
import { WalletIcon, ChartIcon, ArrowUpIcon, TargetIcon } from "@/components/icons";
import { portfolio } from "@/lib/data";
import { formatPKR } from "@/lib/format";

export const metadata = { title: "Portfolio · Sarmaya" };

export default function PortfolioPage() {
  return (
    <>
      <PageHeader title="Portfolio" subtitle="Your complete holdings breakdown" />

      <div className="space-y-6">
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
            label="Annualised Return"
            value={`${portfolio.xirr}%`}
            changeLabel="XIRR p.a."
            icon={<TargetIcon className="h-5 w-5" />}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <AllocationCard />
          <SectorAllocationCard />
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <DividendIncomeCard />
          <GoalsCard />
        </div>

        <SIPCard />

        <HoldingsTable title="All Holdings" />
      </div>
    </>
  );
}
