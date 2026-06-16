import { Card, CardHeader, Badge } from "./ui/Card";
import { news, type NewsItem } from "@/lib/data";

const tagTone: Record<NewsItem["tag"], "brand" | "positive" | "warning" | "neutral"> = {
  Markets: "brand",
  Funds: "positive",
  Economy: "warning",
  Company: "neutral",
};

export function NewsCard({ limit }: { limit?: number }) {
  const items = limit ? news.slice(0, limit) : news;

  return (
    <Card>
      <CardHeader title="Market News" subtitle="Latest from PSX & economy" />
      <ul className="divide-y divide-slate-50">
        {items.map((n) => (
          <li
            key={n.id}
            className="flex cursor-pointer flex-col gap-1.5 px-5 py-3.5 transition-colors hover:bg-slate-50/60"
          >
            <div className="flex items-center gap-2">
              <Badge tone={tagTone[n.tag]}>{n.tag}</Badge>
              <span className="text-xs text-slate-400">
                {n.source} · {n.time}
              </span>
            </div>
            <p className="text-sm font-medium leading-snug text-ink">{n.title}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
