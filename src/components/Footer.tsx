import Link from "next/link";

const columns = [
  {
    title: "Products",
    links: [
      { label: "Portfolio", href: "/portfolio" },
      { label: "Market Overview", href: "/markets" },
      { label: "Trainings", href: "/trainings" },
      { label: "Plans", href: "/plans" },
    ],
  },
  {
    title: "Markets",
    links: [
      { label: "Stocks", href: "/stocks" },
      { label: "Mutual Funds", href: "/mutual-funds" },
      { label: "Crypto", href: "/crypto" },
      { label: "Sectors", href: "/sectors" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "All Calculators", href: "/tools" },
      { label: "Stock Screener", href: "/stocks/screener" },
      { label: "Compare Stocks", href: "/stocks/compare" },
      { label: "Economy", href: "/economy" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Explore", href: "/explore" },
      { label: "Webinars", href: "/webinars" },
      { label: "Property", href: "/property" },
      { label: "Payouts", href: "/payouts" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-surface">
      <div className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-base font-bold text-gold-400 ring-1 ring-gold-500/40">
                S
              </span>
              <span className="flex items-baseline gap-1.5">
                <span className="text-lg font-semibold tracking-tight text-ink">sarmaya</span>
                <span className="text-sm font-semibold text-gold-600">المالية</span>
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Financial markets, research &amp; portfolio tracking.
              <br />
              Kingdom of Saudi Arabia · SAR-denominated.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                {col.title}
              </p>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-slate-600 hover:text-brand-700"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 Sarmaya Clone. Demo project — all data is illustrative.</p>
          <p>Not investment advice.</p>
        </div>
      </div>
    </footer>
  );
}
