import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="text-5xl font-bold gradient-text">404</h1>
      <p className="mt-3 text-white/60">Halaman yang kamu cari tidak ditemukan.</p>
      <Link href="/" className="btn-primary mt-6 rounded-xl px-6 py-3 font-semibold">Kembali ke Beranda</Link>
    </main>
  );
}
