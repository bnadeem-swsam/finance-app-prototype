import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { TransactionsTable } from "@/components/TransactionsTable";
import { ExchangeIcon, ArrowUpIcon, WalletIcon } from "@/components/icons";
import { transactions } from "@/lib/data";
import { formatPKR } from "@/lib/format";

export const metadata = { title: "Transactions · Sarmaya" };

const sumBy = (type: string) =>
  transactions
    .filter((t) => t.type === type)
    .reduce((acc, t) => acc + t.amount, 0);

export default function TransactionsPage() {
  const invested = sumBy("Buy");
  const dividends = sumBy("Dividend");
  const deposits = sumBy("Deposit");

  return (
    <>
      <PageHeader title="Transactions" subtitle="Your activity history" />

      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            label="Invested (Buys)"
            value={formatPKR(invested)}
            icon={<ExchangeIcon className="h-5 w-5" />}
          />
          <StatCard
            label="Dividends Received"
            value={formatPKR(dividends)}
            icon={<ArrowUpIcon className="h-5 w-5" />}
          />
          <StatCard
            label="Deposits"
            value={formatPKR(deposits)}
            icon={<WalletIcon className="h-5 w-5" />}
          />
        </div>

        <TransactionsTable title="All Transactions" />
      </div>
    </>
  );
}
