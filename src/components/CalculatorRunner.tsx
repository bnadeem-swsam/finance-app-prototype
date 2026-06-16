"use client";

import { useMemo, useState } from "react";
import { calculatorMap, type CalcField } from "@/lib/calculators";
import { Card } from "./ui/Card";

function FieldInput({
  field,
  value,
  onChange,
}: {
  field: CalcField;
  value: string;
  onChange: (v: string) => void;
}) {
  const labelEl = (
    <label className="mb-1.5 flex items-center justify-between text-sm font-medium text-slate-600">
      <span>{field.label}</span>
      {field.help ? (
        <span className="text-xs font-normal text-slate-400">{field.help}</span>
      ) : null}
    </label>
  );

  if (field.type === "select" && field.options) {
    return (
      <div>
        {labelEl}
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-surface px-3 py-2.5 text-sm text-ink focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
        >
          {field.options.map((o) => (
            <option key={o.label} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  const prefix = field.type === "currency" ? "Rs" : null;
  const suffix = field.suffix ?? (field.type === "percent" ? "%" : null);

  return (
    <div>
      {labelEl}
      <div className="flex items-center rounded-xl border border-slate-200 bg-surface focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
        {prefix ? (
          <span className="pl-3 text-sm text-slate-400">{prefix}</span>
        ) : null}
        <input
          type="number"
          inputMode="decimal"
          step={field.step ?? "any"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent px-3 py-2.5 text-sm text-ink focus:outline-none"
        />
        {suffix ? (
          <span className="pr-3 text-sm text-slate-400">{suffix}</span>
        ) : null}
      </div>
    </div>
  );
}

export function CalculatorRunner({ slug }: { slug: string }) {
  const calc = calculatorMap[slug];

  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries((calc?.fields ?? []).map((f) => [f.name, String(f.default)]))
  );

  const results = useMemo(() => {
    if (!calc) return [];
    const numeric: Record<string, number> = {};
    for (const f of calc.fields) numeric[f.name] = Number(values[f.name] || 0);
    try {
      return calc.compute(numeric);
    } catch {
      return [];
    }
  }, [calc, values]);

  if (!calc) return null;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      {/* Inputs */}
      <Card className="p-5 lg:col-span-3">
        <h2 className="text-sm font-semibold text-ink">Inputs</h2>
        <p className="mt-1 text-xs text-slate-500">{calc.description}</p>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {calc.fields.map((f) => (
            <FieldInput
              key={f.name}
              field={f}
              value={values[f.name]}
              onChange={(v) => setValues((s) => ({ ...s, [f.name]: v }))}
            />
          ))}
        </div>
        {calc.note ? (
          <p className="mt-5 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
            {calc.note}
          </p>
        ) : null}
      </Card>

      {/* Results */}
      <div className="lg:col-span-2">
        <Card className="p-5 lg:sticky lg:top-20">
          <h2 className="text-sm font-semibold text-ink">Results</h2>
          <ul className="mt-4 space-y-3">
            {results.map((r, i) => (
              <li
                key={`${r.label}-${i}`}
                className={`flex items-baseline justify-between gap-3 rounded-xl px-3 py-2.5 ${
                  r.highlight ? "bg-brand-50" : "bg-slate-50"
                }`}
              >
                <span className="text-sm text-slate-600">{r.label}</span>
                <span
                  className={`text-right text-sm font-bold tabular-nums ${
                    r.tone === "positive"
                      ? "text-emerald-600"
                      : r.tone === "negative"
                        ? "text-rose-600"
                        : r.highlight
                          ? "text-brand-700"
                          : "text-ink"
                  }`}
                >
                  {r.value}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
