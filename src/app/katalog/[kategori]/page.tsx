import Link from "next/link";
import { CATEGORIES, type Category } from "@/lib/data";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import CatalogGrid from "@/components/sections/CatalogGrid";

export default async function KategoriPage({ params }: { params: Promise<{ kategori: string }> }) {
  const { kategori } = await params;
  const decoded = decodeURIComponent(kategori);
  const valid = CATEGORIES.includes(decoded as Category) && decoded !== "Semua";

  return (
    <div>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-14">
        {!valid ? (
          <div className="text-center">
            <h1 className="text-2xl font-bold">Kategori tidak ditemukan</h1>
            <Link href="/" className="mt-4 inline-block text-indigo-400 hover:underline">← Kembali ke beranda</Link>
          </div>
        ) : (
          <>
            <h1 className="mb-8 text-3xl font-bold">Kategori: {decoded}</h1>
            <CatalogGrid category={decoded as Category} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
