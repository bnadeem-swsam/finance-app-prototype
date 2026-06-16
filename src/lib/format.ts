// Formatting helpers. SAR (Saudi Riyal) is the platform currency, rendered
// with a "SAR" prefix and standard thousands grouping.

const grouped = new Intl.NumberFormat("en-US");

export function formatPKR(value: number, fractionDigits = 0): string {
  const n = grouped.format(
    Number(
      fractionDigits > 0 ? value.toFixed(fractionDigits) : Math.round(value)
    )
  );
  return `SAR ${n}`;
}

/** Compact currency for tight spaces: SAR 4.29M, SAR 785.6K. */
export function formatCompactPKR(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `SAR ${(value / 1_000_000).toFixed(2)}M`;
  if (abs >= 1_000) return `SAR ${(value / 1_000).toFixed(1)}K`;
  return formatPKR(value);
}

export function formatNumber(value: number, fractionDigits = 0): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

/** Signed percentage, e.g. +22.45% / -1.30%. */
export function formatPct(value: number, fractionDigits = 2): string {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(fractionDigits)}%`;
}

/** Signed currency, e.g. +SAR 12,340 / -SAR 4,100. */
export function formatSignedPKR(value: number): string {
  const sign = value > 0 ? "+" : value < 0 ? "-" : "";
  return `${sign}${formatPKR(Math.abs(value))}`;
}

/** Tailwind text color class for gain/loss. */
export function changeColor(value: number): string {
  if (value > 0) return "text-emerald-600";
  if (value < 0) return "text-rose-600";
  return "text-slate-500";
}

/** Market cap given a value in MILLIONS of SAR → SAR 1.23T / SAR 305.0B / SAR 250M. */
export function formatMarketCap(millions: number): string {
  if (millions >= 1_000_000) return `SAR ${(millions / 1_000_000).toFixed(2)}T`;
  if (millions >= 1_000) return `SAR ${(millions / 1_000).toFixed(1)}B`;
  return `SAR ${grouped.format(Math.round(millions))}M`;
}

export function formatUSD(value: number, fractionDigits = 2): string {
  return `$${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value)}`;
}
