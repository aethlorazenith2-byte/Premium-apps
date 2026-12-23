import Link from "next/link";
import { APPS, CATEGORIES } from "@/lib/data";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import AppCard from "@/components/sections/AppCard";
import CatalogGrid from "@/components/sections/CatalogGrid";

export default function Home() {
  const featured = APPS.filter((a) => a.featured);
  return (
    <div>
      <Header />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-20 text-center">
        <p className="mb-4 inline-block rounded-full border border-white/15 px-4 py-1.5 text-xs text-white/70">
          🇮🇩 Marketplace aplikasi premium #1 — lisensi resmi & garansi 30 hari
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
          Beli <span className="gradient-text">Aplikasi Premium</span> Original, Harga Terbaik
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-white/60">
          Kumpulan aplikasi produktivitas, kreatif, keamanan, dan utilitas pilihan. Aktivasi instan, pembayaran QRIS/transfer/e-wallet, dan garansi uang kembali 30 hari.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="#katalog" className="btn-primary rounded-xl px-7 py-3 font-semibold">Jelajahi Katalog</Link>
          <Link href="#kenapa" className="rounded-xl border border-white/15 px-7 py-3 font-semibold text-white/80 hover:bg-white/5">
            Kenapa PremiumApps?
          </Link>
        </div>
        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-4 text-center">
          {[["12rb+", "pengguna aktif"], ["40+", "aplikasi premium"], ["4.8★", "rating rata-rata"]].map(([v, l]) => (
            <div key={l} className="glass rounded-2xl py-4">
              <p className="text-2xl font-bold gradient-text">{v}</p>
              <p className="text-xs text-white/50">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-4">
        <h2 className="mb-6 text-2xl font-bold">Paling Laris 🔥</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
      </section>

      {/* Catalog */}
      <section id="katalog" className="mx-auto max-w-6xl px-4 pt-16">
        <h2 className="mb-6 text-2xl font-bold">Semua Katalog</h2>
        <div className="mb-6 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <a
              key={c}
              href={`/katalog/${encodeURIComponent(c)}`}
              className="rounded-full border border-white/15 px-4 py-1.5 text-sm text-white/70 hover:border-white/40 hover:text-white"
            >
              {c}
            </a>
          ))}
        </div>
        <CatalogGrid />
      </section>

      {/* Why */}
      <section id="kenapa" className="mx-auto max-w-6xl px-4 pt-20">
        <h2 className="mb-8 text-center text-2xl font-bold">Kenapa Beli di PremiumApps?</h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            ["⚡", "Aktivasi Instan", "Kode lisensi dikirim otomatis ke email maksimal 2 menit setelah pembayaran terverifikasi."],
            ["🛡️", "100% Original", "Semua lisensi resmi dari developer resmi. Garansi uang kembali 30 hari tanpa ribet."],
            ["💬", "Support 24/7", "Tim support bahasa Indonesia siap membantu instalasi dan aktivasi kapan pun."],
          ].map(([icon, title, desc]) => (
            <div key={title} className="glass rounded-2xl p-6">
              <p className="text-2xl">{icon}</p>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-white/60">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <div className="glass rounded-3xl p-10 text-center">
          <h2 className="text-2xl font-bold">Siap upgrade ke versi premium?</h2>
          <p className="mx-auto mt-3 max-w-md text-white/60">
            Gunakan promo <strong className="gradient-text">HEMAT10</strong> — diskon 10% otomatis di keranjang untuk semua produk.
          </p>
          <Link href="#katalog" className="btn-primary mt-6 inline-block rounded-xl px-8 py-3 font-semibold">Mulai Belanja</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
