import { PageHeader } from "@/components/PageHeader";
import { FundScreener } from "@/components/FundScreener";

export const metadata = { title: "Mutual Fund Screener · Sarmaya" };

export default function FundScreenerPage() {
  return (
    <>
      <PageHeader
        title="Mutual Fund Screener"
        subtitle="Filter funds by category, then sort by returns, AUM, risk and fees"
        crumbs={[{ label: "Mutual Funds", href: "/mutual-funds" }, { label: "Screener" }]}
      />
      <FundScreener />
    </>
  );
}
