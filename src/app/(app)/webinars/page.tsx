import { PageHeader } from "@/components/PageHeader";
import { Card, CardHeader, Badge } from "@/components/ui/Card";
import { VideoIcon, CalendarIcon } from "@/components/icons";
import { webinars, type Webinar } from "@/lib/data";

export const metadata = { title: "Webinars · Sarmaya" };

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });
}

function WebinarRow({ w }: { w: Webinar }) {
  const upcoming = w.status === "Upcoming";
  return (
    <li className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-slate-50/60">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <VideoIcon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-ink">{w.title}</p>
        <p className="flex items-center gap-1 text-xs text-slate-400">
          <CalendarIcon className="h-3.5 w-3.5" />
          {fmt(w.date)} · {w.duration} · {w.speaker}
        </p>
      </div>
      <button
        className={`shrink-0 rounded-lg px-3.5 py-1.5 text-sm font-semibold ${
          upcoming
            ? "bg-brand-600 text-white hover:bg-brand-700"
            : "border border-slate-200 text-ink hover:bg-slate-50"
        }`}
      >
        {upcoming ? "Register" : "Watch"}
      </button>
    </li>
  );
}

export default function WebinarsPage() {
  const upcoming = webinars.filter((w) => w.status === "Upcoming");
  const recorded = webinars.filter((w) => w.status === "Recorded");

  return (
    <>
      <PageHeader
        title="Webinars"
        subtitle="Live sessions and recordings from the Sarmaya desk"
        crumbs={[{ label: "Explore" }, { label: "Webinars" }]}
      />

      <div className="space-y-6">
        <Card>
          <CardHeader title="Upcoming" subtitle={`${upcoming.length} sessions`} />
          <ul className="divide-y divide-slate-50">
            {upcoming.map((w) => (
              <WebinarRow key={w.id} w={w} />
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader title="Recorded" subtitle={`${recorded.length} on demand`} />
          <ul className="divide-y divide-slate-50">
            {recorded.map((w) => (
              <WebinarRow key={w.id} w={w} />
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
