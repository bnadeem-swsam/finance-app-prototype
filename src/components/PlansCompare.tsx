import { Card, CardHeader } from "./ui/Card";
import { planCompare, planCompareColumns } from "@/lib/data";
import { CheckIcon } from "./icons";

function Cell({ v }: { v: string | boolean }) {
  if (typeof v === "boolean") {
    return v ? (
      <CheckIcon className="mx-auto h-4 w-4 text-emerald-600" />
    ) : (
      <span className="text-slate-300">—</span>
    );
  }
  return <span>{v}</span>;
}

export function PlansCompare() {
  return (
    <Card>
      <CardHeader
        title="Compare Plans"
        subtitle="Pick the plan that fits your needs"
      />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="sticky top-0 z-10">
            <tr className="border-b border-slate-100 bg-surface text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="sticky left-0 bg-surface px-5 py-3 text-left">Feature</th>
              {planCompareColumns.map((c) => (
                <th key={c} className="px-5 py-3 text-center">
                  {c}
                  {c === "Elite" ? (
                    <span className="block text-[10px] font-normal normal-case text-slate-400">
                      Alumni Only
                    </span>
                  ) : null}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {planCompare.map((row) => (
              <tr key={row.label} className="hover:bg-slate-50/60">
                <td className="sticky left-0 whitespace-nowrap bg-surface px-5 py-3 font-medium text-ink">
                  {row.label}
                </td>
                {row.values.map((v, i) => (
                  <td
                    key={i}
                    className="px-5 py-3 text-center text-slate-600 tabular-nums"
                  >
                    <Cell v={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
