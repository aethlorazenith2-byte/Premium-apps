import { APPS, type Category } from "@/lib/data";
import AppCard from "@/components/sections/AppCard";

export default function CatalogGrid({ category = "Semua" }: { category?: "Semua" | Category }) {
  const items = category === "Semua" ? APPS : APPS.filter((a) => a.category === category);
  if (items.length === 0) {
    return <p className="text-center text-white/50">Tidak ada aplikasi di kategori ini.</p>;
  }
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((app) => (
        <AppCard key={app.slug} app={app} />
      ))}
    </div>
  );
}
