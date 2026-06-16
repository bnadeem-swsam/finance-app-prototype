"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { topNav } from "./nav-config";
import { MenuIcon, CloseIcon, ChevronDownIcon } from "./icons";

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  // Close the drawer on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Lock body scroll + close on Esc while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 px-2.5 text-slate-700 transition-colors hover:bg-slate-50 lg:hidden"
      >
        <MenuIcon className="h-5 w-5" />
        <span className="text-sm font-medium">Menu</span>
      </button>

      {/* Backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-80 max-w-[85vw] flex-col bg-navy-900 text-slate-200 transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500 text-base font-bold text-navy-900">
              S
            </span>
            <span className="flex items-baseline gap-1.5">
              <span className="text-lg font-semibold tracking-tight text-white">sarmaya</span>
              <span className="text-sm font-semibold text-gold-400">المالية</span>
            </span>
          </Link>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-white/5 hover:text-white"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-2">
          {topNav.map((item) => {
            if (!item.columns && item.href) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block rounded-xl px-3 py-3 text-sm font-semibold text-white hover:bg-white/5"
                >
                  {item.label}
                </Link>
              );
            }
            const isOpen = expanded === item.label;
            return (
              <div key={item.label} className="border-b border-white/5 last:border-0">
                <button
                  onClick={() => setExpanded(isOpen ? null : item.label)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-white hover:bg-white/5"
                >
                  {item.label}
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen ? (
                  <div className="space-y-3 px-3 pb-3">
                    {item.columns!.map((col) => (
                      <div key={col.title}>
                        <p className="px-1 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          {col.title}
                        </p>
                        <ul>
                          {col.links.map((l) => (
                            <li key={`${col.title}-${l.label}`}>
                              <Link
                                href={l.href}
                                className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
                              >
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="border-t border-white/5 p-4">
          <Link
            href="/plans"
            className="block rounded-xl bg-brand-500 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-400"
          >
            View Plans
          </Link>
        </div>
      </aside>
    </>
  );
}
