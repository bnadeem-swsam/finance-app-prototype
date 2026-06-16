"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { topNav, type NavItem } from "./nav-config";
import { MobileNav } from "./MobileNav";
import { SearchIcon, ChevronDownIcon } from "./icons";

function itemIsActive(item: NavItem, pathname: string): boolean {
  if (item.href && item.href !== "/") return pathname.startsWith(item.href);
  if (item.columns)
    return item.columns.some((c) =>
      c.links.some((l) => l.href !== "/" && pathname.startsWith(l.href))
    );
  return false;
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);

  // Close the mega-menu whenever the route changes or Esc is pressed.
  useEffect(() => setOpen(null), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = topNav.find((i) => i.label === open);

  return (
    <header
      className="sticky top-0 z-40 border-b border-slate-200/80 bg-surface/90 backdrop-blur-md"
      onMouseLeave={() => setOpen(null)}
    >
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <MobileNav />

        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-base font-bold text-gold-400 ring-1 ring-gold-500/40">
            S
          </span>
          <span className="flex items-baseline gap-1.5 leading-none">
            <span className="text-lg font-semibold tracking-tight text-ink">sarmaya</span>
            <span className="text-sm font-semibold text-gold-600">المالية</span>
          </span>
        </Link>

        <nav className="ml-4 hidden items-center gap-1 lg:flex">
          {topNav.map((item) => {
            const isActive = itemIsActive(item, pathname);
            if (!item.columns && item.href) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-brand-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }
            return (
              <button
                key={item.label}
                onMouseEnter={() => setOpen(item.label)}
                onClick={() => setOpen(open === item.label ? null : item.label)}
                aria-expanded={open === item.label}
                className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  open === item.label || isActive
                    ? "bg-slate-50 text-brand-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-ink"
                }`}
              >
                {item.label}
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform ${
                    open === item.label ? "rotate-180" : ""
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative hidden md:block">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search…"
              className="w-44 rounded-xl border border-slate-200 bg-app py-2 pl-9 pr-3 text-sm text-ink placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 lg:w-56"
            />
          </div>
          <Link
            href="/plans"
            className="hidden rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700 sm:block"
          >
            Plans
          </Link>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-semibold text-white">
            BN
          </span>
        </div>
      </div>

      {/* Mega-menu panel */}
      {active?.columns ? (
        <div className="absolute left-0 right-0 top-full hidden border-b border-slate-200 bg-surface shadow-lg lg:block">
          <div className="px-4 py-6 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
              {active.columns.map((col) => (
                <div key={col.title}>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {col.title}
                  </p>
                  <ul className="space-y-1.5">
                    {col.links.map((l) => (
                      <li key={`${col.title}-${l.label}`}>
                        <Link
                          href={l.href}
                          className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
                        >
                          {l.label}
                          {l.badge ? (
                            <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                              {l.badge}
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
