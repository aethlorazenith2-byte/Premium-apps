import Link from "next/link";
import type { AppItem } from "@/lib/data";
import { formatIDR } from "@/lib/data";
import AppIcon from "@/components/ui/AppIcon";
import Stars from "@/components/ui/Stars";

export default function AppCard({ app }: { app: AppItem }) {
  const discount = Math.round((1 - app.price / app.originalPrice) * 100);
  return (
    <Link
      href={`/apps/${app.slug}`}
      className="glass card-hover flex flex-col rounded-2xl p-5"
    >
      <div className="flex items-start gap-4">
        <AppIcon initials={app.icon} gradient={app.gradient} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate font-semibold">{app.name}</h3>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-400">
              -{discount}%
            </span>
          </div>
          <p className="mt-1 line-clamp-2 text-sm text-white/60">{app.tagline}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs text-white/50">
        <Stars rating={app.rating} />
        <span>{app.rating.toFixed(1)} · {app.reviews.toLocaleString("id-ID")} ulasan</span>
      </div>
      <div className="mt-auto flex items-end justify-between pt-4">
        <div>
          <span className="text-xs text-white/40 line-through">{formatIDR(app.originalPrice)}</span>
          <p className="text-lg font-bold gradient-text">{formatIDR(app.price)}</p>
        </div>
        <span className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-white/70">{app.category}</span>
      </div>
    </Link>
  );
}
