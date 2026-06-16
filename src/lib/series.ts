// Deterministic pseudo-random price/NAV series for detail-page charts.
// Seeded by a string so server-rendered output is stable across builds.

export function synthSeries(
  seed: string,
  start: number,
  end: number,
  points = 26,
  volatility = 0.05
): number[] {
  let s = 0;
  for (const ch of seed) s = (s * 31 + ch.charCodeAt(0)) % 2147483647;
  const rand = () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
  const out: number[] = [];
  for (let i = 0; i < points; i++) {
    const t = i / (points - 1);
    const base = start + (end - start) * t;
    const wiggle = (rand() - 0.5) * 2 * volatility * Math.max(base, 1);
    out.push(Math.max(0, base + wiggle));
  }
  out[points - 1] = end; // pin the final point to the real current value
  return out;
}
