import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { CalculatorRunner } from "@/components/CalculatorRunner";
import {
  calculators,
  calculatorMap,
  calculatorsByCategory,
} from "@/lib/calculators";

export function generateStaticParams() {
  return calculators.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const calc = calculatorMap[slug];
  return { title: calc ? `${calc.title} · Sarmaya` : "Calculator · Sarmaya" };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const calc = calculatorMap[slug];
  if (!calc) notFound();

  const related = calculatorsByCategory(calc.category)
    .filter((c) => c.slug !== calc.slug)
    .slice(0, 5);

  return (
    <>
      <PageHeader
        title={calc.title}
        subtitle={calc.description}
        crumbs={[
          { label: "Tools", href: "/tools" },
          { label: calc.category },
          { label: calc.title },
        ]}
      />

      <CalculatorRunner slug={slug} />

      {related.length > 0 ? (
        <div className="mt-8">
          <h2 className="mb-3 text-sm font-semibold text-ink">
            More {calc.category} tools
          </h2>
          <div className="flex flex-wrap gap-2">
            {related.map((c) => (
              <Link
                key={c.slug}
                href={`/calculator/${c.slug}`}
                className="rounded-full border border-slate-200 bg-surface px-3.5 py-1.5 text-sm text-slate-600 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
              >
                {c.title.replace(/ Calculator$/, "")}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
