import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { FundScreener } from "@/components/FundScreener";

export const metadata = { title: "Mutual Funds · Sarmaya" };

export default function MutualFundsPage() {
  return (
    <>
      <PageHeader
        title="Mutual Funds"
        subtitle="Browse fund NAVs, returns, AUM and risk"
        crumbs={[{ label: "Markets" }, { label: "Mutual Funds" }]}
        action={
          <Link
            href="/mutual-funds/compare"
            className="rounded-xl border border-slate-200 bg-surface px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
          >
            Compare Funds
          </Link>
        }
      />
      <FundScreener />
    </>
  );
}
