import Link from "next/link";
import { Card, CardHeader, Badge } from "./ui/Card";
import {
  transactions as allTx,
  type Transaction,
} from "@/lib/data";
import { formatPKR, formatNumber } from "@/lib/format";

const typeTone: Record<Transaction["type"], "positive" | "negative" | "brand" | "neutral"> = {
  Buy: "brand",
  Sell: "negative",
  Dividend: "positive",
  Deposit: "neutral",
};

const statusTone: Record<Transaction["status"], "positive" | "warning" | "neutral"> = {
  Completed: "positive",
  Pending: "warning",
  Processing: "warning",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function TransactionsTable({
  limit,
  title = "Recent Transactions",
}: {
  limit?: number;
  title?: string;
}) {
  const rows = limit ? allTx.slice(0, limit) : allTx;

  return (
    <Card>
      <CardHeader
        title={title}
        subtitle={`${allTx.length} total`}
        action={
          <Link
            href="/transactions"
            className="text-xs font-semibold text-brand-600 hover:text-brand-700"
          >
            View all
          </Link>
        }
      />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <tr className="border-b border-slate-100 text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="px-5 py-3 font-medium">Transaction</th>
              <th className="px-5 py-3 font-medium">Type</th>
              <th className="px-5 py-3 text-right font-medium">Units</th>
              <th className="px-5 py-3 text-right font-medium">Amount</th>
              <th className="px-5 py-3 text-right font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((t) => (
              <tr key={t.id} className="transition-colors hover:bg-slate-50/60">
                <td className="px-5 py-3.5">
                  <p className="text-sm font-semibold text-ink">{t.asset}</p>
                  <p className="text-xs text-slate-400">
                    {t.id} · {formatDate(t.date)}
                  </p>
                </td>
                <td className="px-5 py-3.5">
                  <Badge tone={typeTone[t.type]}>{t.type}</Badge>
                </td>
                <td className="px-5 py-3.5 text-right text-sm tabular-nums text-slate-600">
                  {t.units !== null ? formatNumber(t.units, 2) : "—"}
                </td>
                <td className="px-5 py-3.5 text-right text-sm font-semibold tabular-nums text-ink">
                  {formatPKR(t.amount)}
                </td>
                <td className="px-5 py-3.5 text-right">
                  <Badge tone={statusTone[t.status]}>{t.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
