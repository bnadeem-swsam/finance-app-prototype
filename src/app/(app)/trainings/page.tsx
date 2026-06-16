import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/Card";
import { GraduationIcon, StarIcon } from "@/components/icons";
import { trainings } from "@/lib/data";
import { formatPKR } from "@/lib/format";

export const metadata = { title: "Trainings · Sarmaya" };

export default function TrainingsPage() {
  return (
    <>
      <PageHeader
        title="Trainings & Courses"
        subtitle="Learn investing, trading and personal finance"
        crumbs={[{ label: "Explore" }, { label: "Trainings" }]}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {trainings.map((t) => (
          <div
            key={t.id}
            className="flex flex-col rounded-2xl border border-slate-200/80 bg-surface shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex h-32 items-center justify-center rounded-t-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
              <GraduationIcon className="h-10 w-10" />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between">
                <Badge tone="brand">{t.level}</Badge>
                <span className="flex items-center gap-1 text-xs font-semibold text-amber-500">
                  <StarIcon className="h-3.5 w-3.5" />
                  {t.rating.toFixed(1)}
                </span>
              </div>
              <h3 className="mt-3 text-base font-semibold text-ink">{t.title}</h3>
              <p className="mt-1 text-xs text-slate-500">
                {t.lessons} lessons · {t.hours} hours
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-ink">{formatPKR(t.price)}</span>
                <button className="rounded-lg bg-brand-600 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-brand-700">
                  Enroll
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
