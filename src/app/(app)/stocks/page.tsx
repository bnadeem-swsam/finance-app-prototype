import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { StockScreener } from "@/components/StockScreener";

export const metadata = { title: "Stocks · Sarmaya" };

export default function StocksPage() {
  return (
    <>
      <PageHeader
        title="All Stocks"
        subtitle="Browse and filter Pakistan Stock Exchange listings"
        crumbs={[{ label: "Markets" }, { label: "Stocks" }]}
        action={
          <Link
            href="/stocks/compare"
            className="rounded-xl border border-slate-200 bg-surface px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
          >
            Compare Stocks
          </Link>
        }
      />
      <StockScreener />
    </>
  );
}
