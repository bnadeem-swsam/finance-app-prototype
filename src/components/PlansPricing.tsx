"use client";

import { useState } from "react";
import { planTiers, commonPlanFeatures } from "@/lib/data";
import { formatNumber } from "@/lib/format";
import { CheckIcon } from "./icons";

const pkr = (n: number) => `SAR ${formatNumber(n)}`;

export function PlansPricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <div>
      {/* Billing toggle */}
      <div className="mb-8 flex justify-center">
        <div className="flex rounded-xl bg-slate-100 p-1">
          <button
            onClick={() => setYearly(false)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              !yearly ? "bg-surface text-brand-700 shadow-sm" : "text-slate-500"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setYearly(true)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              yearly ? "bg-surface text-brand-700 shadow-sm" : "text-slate-500"
            }`}
          >
            Yearly <span className="text-emerald-600">(20% OFF)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {planTiers.map((plan) => {
          const discounted =
            plan.monthly != null ? Math.round(plan.monthly * 0.8) : null;
          const shown = yearly ? discounted : plan.monthly;
          return (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border p-5 shadow-sm ${
                plan.highlighted
                  ? "border-brand-300 bg-surface ring-2 ring-brand-200"
                  : "border-slate-200/80 bg-surface"
              }`}
            >
              {plan.tag ? (
                <span
                  className={`absolute -top-3 left-5 rounded-full px-3 py-1 text-xs font-semibold text-white ${
                    plan.tag === "Most Popular" ? "bg-brand-600" : "bg-slate-700"
                  }`}
                >
                  {plan.tag}
                </span>
              ) : null}

              <h3 className="text-lg font-bold text-ink">{plan.name}</h3>
              <p className="mt-1 min-h-[40px] text-xs text-slate-500">
                {plan.description}
              </p>

              <div className="mt-4 flex items-baseline gap-1">
                {plan.custom ? (
                  <span className="text-2xl font-bold text-ink">Customise</span>
                ) : (
                  <>
                    <span className="text-2xl font-bold text-ink">
                      {pkr(shown ?? 0)}
                    </span>
                    <span className="text-sm text-slate-400">/mo</span>
                  </>
                )}
              </div>
              {yearly && !plan.custom && plan.monthly ? (
                <p className="mt-0.5 text-xs text-slate-400 line-through">
                  {pkr(plan.monthly)}/mo
                </p>
              ) : (
                <p className="mt-0.5 text-xs text-transparent">.</p>
              )}

              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                {commonPlanFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-slate-600">
                    <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    {f}
                  </li>
                ))}
                {plan.extras.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-xs font-medium text-ink"
                  >
                    <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-2">
                {plan.ctas.map((c) => (
                  <button
                    key={c.label}
                    className={`w-full rounded-xl py-2.5 text-sm font-semibold transition-colors ${
                      c.primary
                        ? "bg-brand-600 text-white hover:bg-brand-700"
                        : "border border-slate-200 text-ink hover:bg-slate-50"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
