import { PageHeader } from "@/components/PageHeader";
import { MarketTable } from "@/components/Markets";
import { cryptoRows } from "@/lib/data";

export const metadata = { title: "Crypto · Sarmaya" };

export default function CryptoPage() {
  return (
    <>
      <PageHeader
        title="Cryptocurrency"
        subtitle="Major coins by market activity (USD)"
        crumbs={[{ label: "Markets" }, { label: "Crypto" }]}
      />
      <MarketTable title="Top Coins" subtitle="Spot prices in USD" rows={cryptoRows} unit="$" />
      <p className="mt-6 text-xs text-slate-400">
        Prices are illustrative placeholders for this demo, not live quotes.
      </p>
    </>
  );
}
