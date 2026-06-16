import Link from "next/link";
import { tickerStocks } from "@/lib/data";
import { formatNumber, formatPct, changeColor } from "@/lib/format";
import { ArrowUpIcon, ArrowDownIcon } from "./icons";

export function Ticker() {
  // Duplicate the list so the -50% marquee shift loops seamlessly.
  const items = [...tickerStocks, ...tickerStocks];

  return (
    <div className="ticker-mask overflow-hidden border-y border-slate-200 bg-surface">
      <div className="animate-ticker flex w-max items-center gap-8 py-2.5 pl-8">
        {items.map((s, i) => {
          const up = s.changePct >= 0;
          return (
            <Link
              key={i}
              href={`/stocks/${s.symbol}`}
              className="flex items-center gap-2 whitespace-nowrap text-sm hover:opacity-80"
            >
              <span className="font-semibold text-ink">{s.symbol}</span>
              <span className="tabular-nums text-slate-600">
                {formatNumber(s.price, 2)}
              </span>
              <span
                className={`flex items-center gap-0.5 text-xs font-medium tabular-nums ${changeColor(
                  s.changePct
                )}`}
              >
                {up ? (
                  <ArrowUpIcon className="h-3 w-3" />
                ) : (
                  <ArrowDownIcon className="h-3 w-3" />
                )}
                {formatPct(s.changePct)}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
