import { PageHeader } from "@/components/PageHeader";
import { FundCompare } from "@/components/FundCompare";

export const metadata = { title: "Compare Funds · Sarmaya" };

export default function CompareFundsPage() {
  return (
    <>
      <PageHeader
        title="Compare Funds"
        subtitle="Compare returns, AUM, risk and fees across funds"
        crumbs={[{ label: "Mutual Funds", href: "/mutual-funds" }, { label: "Compare" }]}
      />
      <FundCompare />
    </>
  );
}
