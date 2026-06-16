import { PageHeader } from "@/components/PageHeader";
import { StockCompare } from "@/components/StockCompare";

export const metadata = { title: "Compare Stocks · Sarmaya" };

export default function CompareStocksPage() {
  return (
    <>
      <PageHeader
        title="Compare Stocks"
        subtitle="Stack up to three companies side by side"
        crumbs={[{ label: "Markets", href: "/stocks" }, { label: "Compare" }]}
      />
      <StockCompare />
    </>
  );
}
