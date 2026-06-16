import { GraduationIcon, CalendarIcon, CheckIcon } from "./icons";
import { trainingCourses } from "@/lib/data";

export function TrainingsSection() {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-ink">Trainings</h2>
          <p className="text-sm text-slate-500">
            Learn to invest and trade from Sarmaya&apos;s experts
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {trainingCourses.map((c) => (
          <div
            key={c.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-surface shadow-sm transition-shadow hover:shadow-md"
          >
            {/* Banner */}
            <div className="bg-gradient-to-br from-brand-600 to-navy-900 p-5 text-white">
              <div className="flex items-center gap-2">
                <GraduationIcon className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  {c.students} Students Worldwide
                </span>
              </div>
              <h3 className="mt-2 text-lg font-bold">{c.title}</h3>
              <p className="mt-1 text-sm text-white/85">{c.tagline}</p>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col p-5">
              <dl className="space-y-2.5 text-sm">
                <div className="flex items-start gap-2">
                  <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <div>
                    <dt className="text-xs text-slate-400">Registration</dt>
                    <dd className="font-medium text-ink">{c.registration}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <div>
                    <dt className="text-xs text-slate-400">Next batch starts</dt>
                    <dd className="font-medium text-ink">{c.nextBatch}</dd>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                    {c.trainer
                      .split(" ")
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div>
                    <dt className="text-xs text-slate-400">Trainer</dt>
                    <dd className="font-medium text-ink">{c.trainer}</dd>
                  </div>
                </div>
              </dl>

              {/* Early bird */}
              <div className="mt-4 rounded-xl bg-amber-50 p-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                  Early Bird Bonuses
                </p>
                <ul className="mt-1.5 space-y-1">
                  {c.earlyBird.map((b) => (
                    <li key={b} className="flex items-start gap-1.5 text-xs text-amber-800">
                      <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400">Register now for</p>
                  <p className="text-xl font-bold text-ink">{c.priceUsd} USD</p>
                </div>
                <button className="rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700">
                  Enroll Now
                </button>
              </div>
              <p className="mt-2 text-center text-xs text-rose-500">Limited Seats</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
