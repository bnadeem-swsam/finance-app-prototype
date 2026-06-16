import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { CalculatorIcon } from "@/components/icons";
import {
  calculatorCategories,
  calculatorsByCategory,
  calculators,
} from "@/lib/calculators";

export const metadata = { title: "Tools & Calculators · Sarmaya" };

export default function ToolsPage() {
  return (
    <>
      <PageHeader
        title="Tools & Calculators"
        subtitle={`${calculators.length} free calculators for investing, trading, tax & planning`}
        crumbs={[{ label: "Tools" }]}
      />

      <div className="space-y-8">
        {calculatorCategories.map((category) => {
          const items = calculatorsByCategory(category);
          if (items.length === 0) return null;
          return (
            <section key={category}>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
                {category}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/calculator/${c.slug}`}
                    className="group flex gap-3 rounded-2xl border border-slate-200/80 bg-surface p-4 shadow-sm transition-all hover:border-brand-300 hover:shadow-md"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                      <CalculatorIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">
                        {c.title.replace(/ Calculator$/, "")}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                        {c.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
