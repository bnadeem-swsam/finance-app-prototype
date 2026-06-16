"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckIcon, WalletIcon, ChartIcon, SparkleIcon } from "./icons";

interface Slide {
  kicker: string;
  title: string;
  subtitle: string;
  features: string[];
  cta: { label: string; href: string };
  stores?: boolean;
  bg: string;
  visual: "phone" | "premium";
}

const slides: Slide[] = [
  {
    kicker: "KYE App",
    title: "Start Managing Your Finances with KYE",
    subtitle: "Unlock smarter money management on the go.",
    features: ["Track Your Expenses", "Set Goals & Budgets", "Real-Time Insights"],
    cta: { label: "Download the App Today!", href: "/plans" },
    stores: true,
    bg: "from-emerald-500 to-teal-700",
    visual: "phone",
  },
  {
    kicker: "Sarmaaya Prem & Zar",
    title: "Start Your Financial Journey for Just 4000 SAR/Month",
    subtitle:
      "Unlock the tools, insights, and strategies you need to grow your wealth and manage your investments effortlessly.",
    features: [
      "Comprehensive Financial Data",
      "Wealth Building with Zar",
      "Real-Time Analytics",
    ],
    cta: { label: "Unlock Premium Access Now!", href: "/plans" },
    bg: "from-brand-600 to-navy-900",
    visual: "premium",
  },
];

function StoreButton({ store }: { store: "app" | "play" }) {
  return (
    <span className="flex items-center gap-2 rounded-xl bg-black/85 px-3.5 py-2 text-white">
      <span className="text-lg leading-none">{store === "app" ? "" : "▶"}</span>
      <span className="leading-tight">
        <span className="block text-[10px] opacity-80">
          {store === "app" ? "Download on the" : "GET IT ON"}
        </span>
        <span className="block text-sm font-semibold">
          {store === "app" ? "App Store" : "Google Play"}
        </span>
      </span>
    </span>
  );
}

function Visual({ kind }: { kind: Slide["visual"] }) {
  if (kind === "phone") {
    return (
      <div className="relative h-44 w-24 rounded-2xl border-4 border-white/30 bg-white/10 p-2 shadow-xl backdrop-blur">
        <div className="mb-1 h-2 w-8 rounded-full bg-white/40" />
        <div className="space-y-1.5">
          <div className="h-8 rounded-md bg-white/30" />
          <div className="h-3 rounded bg-white/25" />
          <div className="h-3 w-3/4 rounded bg-white/20" />
          <div className="mt-2 flex gap-1">
            <div className="h-6 flex-1 rounded bg-white/25" />
            <div className="h-6 flex-1 rounded bg-white/15" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-44 w-44 items-center justify-center rounded-3xl border border-white/20 bg-white/10 backdrop-blur">
      <SparkleIcon className="h-16 w-16 text-white/90" />
    </div>
  );
}

const featureIcon = (i: number) =>
  i === 0 ? (
    <WalletIcon className="h-4 w-4" />
  ) : i === 1 ? (
    <ChartIcon className="h-4 w-4" />
  ) : (
    <SparkleIcon className="h-4 w-4" />
  );

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  const slide = slides[index];

  return (
    <div
      className="relative overflow-hidden rounded-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={`bg-gradient-to-br ${slide.bg} px-6 py-10 sm:px-10 sm:py-12`}>
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="max-w-2xl text-center md:text-left">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              {slide.kicker}
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              {slide.title}
            </h2>
            <p className="mt-2 text-sm text-white/85 sm:text-base">{slide.subtitle}</p>

            <ul className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
              {slide.features.map((f, i) => (
                <li
                  key={f}
                  className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white"
                >
                  {featureIcon(i)}
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <Link
                href={slide.cta.href}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-ink shadow-sm transition-transform hover:scale-[1.02]"
              >
                <CheckIcon className="h-4 w-4 text-emerald-600" />
                {slide.cta.label}
              </Link>
              {slide.stores ? (
                <div className="flex gap-2 text-xs">
                  <StoreButton store="app" />
                  <StoreButton store="play" />
                </div>
              ) : null}
            </div>
          </div>

          <Visual kind={slide.visual} />
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
