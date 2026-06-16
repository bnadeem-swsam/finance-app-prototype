// Static SVG area + line chart (server component) for detail pages.

export function AreaChart({
  data,
  height = 240,
  color = "#0f7a43",
  labels,
}: {
  data: number[];
  height?: number;
  color?: string;
  labels?: string[];
}) {
  const W = 600;
  const H = height;
  const padX = 8;
  const padTop = 14;
  const padBottom = labels ? 26 : 10;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const innerW = W - padX * 2;
  const innerH = H - padTop - padBottom;

  const pts = data.map((v, i) => ({
    x: padX + (i / (data.length - 1)) * innerW,
    y: padTop + (1 - (v - min) / span) * innerH,
  }));

  const line = pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const last = pts[pts.length - 1];
  const area = `${line} L ${last.x.toFixed(1)} ${H - padBottom} L ${pts[0].x.toFixed(
    1
  )} ${H - padBottom} Z`;

  const gid = `area-${color.replace("#", "")}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height }} preserveAspectRatio="none">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 0.25, 0.5, 0.75, 1].map((t) => (
        <line
          key={t}
          x1={padX}
          y1={padTop + t * innerH}
          x2={W - padX}
          y2={padTop + t * innerH}
          stroke="#e2e8f0"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <path d={area} fill={`url(#${gid})`} />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      {labels ? (
        labels.map((l, i) => (
          <text
            key={i}
            x={padX + (i / (labels.length - 1)) * innerW}
            y={H - 8}
            textAnchor={i === 0 ? "start" : i === labels.length - 1 ? "end" : "middle"}
            className="fill-slate-400"
            style={{ fontSize: 11 }}
          >
            {l}
          </text>
        ))
      ) : null}
    </svg>
  );
}
