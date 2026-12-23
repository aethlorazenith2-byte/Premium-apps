import Link from "next/link";
import { notFound } from "next/navigation";
import { APPS, getApp, formatIDR } from "@/lib/data";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import AppIcon from "@/components/ui/AppIcon";
import Stars from "@/components/ui/Stars";
import AddToCartButton from "@/components/sections/AddToCartButton";

export function generateStaticParams() {
  return APPS.map((a) => ({ slug: a.slug }));
}

export default async function AppDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) notFound();

  const discount = Math.round((1 - app.price / app.originalPrice) * 100);

  return (
    <div>
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-12">
        <Link href="/" className="text-sm text-white/50 hover:text-white">← Kembali ke katalog</Link>

        <div className="glass mt-6 rounded-3xl p-8">
          <div className="flex flex-wrap items-start gap-6">
            <AppIcon initials={app.icon} gradient={app.gradient} size={88} />
            <div className="min-w-0 flex-1">
              <h1 className="text-3xl font-bold">{app.name}</h1>
              <p className="mt-1 text-white/60">{app.tagline}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-white/50">
                <Stars rating={app.rating} />
                <span>{app.rating.toFixed(1)} ({app.reviews.toLocaleString("id-ID")} ulasan)</span>
                <span>· {app.downloads} unduhan</span>
                <span>· v{app.version}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-white/40 line-through">{formatIDR(app.originalPrice)}</p>
              <p className="text-3xl font-bold gradient-text">{formatIDR(app.price)}</p>
              <span className="mt-1 inline-block rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-400">Hemat {discount}%</span>
              <AddToCartButton slug={app.slug} name={app.name} />
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="glass rounded-2xl p-6">
            <h2 className="mb-3 font-semibold">Deskripsi</h2>
            <p className="text-sm leading-relaxed text-white/70">{app.description}</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <h2 className="mb-3 font-semibold">Fitur Unggulan</h2>
            <ul className="space-y-2 text-sm text-white/70">
              {app.features.map((f) => (
                <li key={f} className="flex gap-2"><span className="text-emerald-400">✓</span>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
