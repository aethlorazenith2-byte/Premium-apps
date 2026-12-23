import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PremiumApps — Marketplace Jual Beli Aplikasi Premium",
  description: "Beli aplikasi premium original: produktivitas, kreatif, keamanan, utilitas. Lisensi resmi, harga terbaik, garansi 30 hari.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
