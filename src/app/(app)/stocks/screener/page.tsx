import { PageHeader } from "@/components/PageHeader";
import { StockScreener } from "@/components/StockScreener";

export const metadata = { title: "Stock Screener · Sarmaya" };

export default function StockScreenerPage() {
  return (
    <>
      <PageHeader
        title="Stock Screener"
        subtitle="Sort and filter stocks by price, market cap, P/E, yield, 52-week change and volume"
        crumbs={[{ label: "Markets", href: "/stocks" }, { label: "Screener" }]}
      />
      <StockScreener />
    </>
  );
}
