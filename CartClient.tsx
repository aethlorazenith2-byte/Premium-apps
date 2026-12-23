'use client';

import Link from "next/link";
import { useEffect, useState } from "react";
import type { AppItem } from "@/lib/data";
import { APPS, formatIDR } from "@/lib/data";
import AppIcon from "@/components/ui/AppIcon";

interface CheckoutResult {
  ok: boolean;
  orderId?: string;
  error?: string;
  total?: number;
}

export default function CartClient() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [payment, setPayment] = useState<"transfer" | "qris" | "ewallet">("qris");
  const [result, setResult] = useState<CheckoutResult | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try { setCart(JSON.parse(localStorage.getItem("pa_cart") ?? "{}")); } catch { /* ignore */ }
  }, []);

  const lines = Object.entries(cart)
    .map(([slug, qty]) => ({ app: APPS.find((a) => a.slug === slug), qty }))
    .filter((l): l is { app: AppItem; qty: number } => Boolean(l.app) && l.qty > 0);

  const subtotal = lines.reduce((s, l) => s + l.app.price * l.qty, 0);
  const discount = Math.round(subtotal * 0.1);
  const tax = Math.round((subtotal - discount) * 0.11);
  const total = subtotal - discount + tax;

  function setQty(slug: string, qty: number) {
    const next = { ...cart };
    if (qty <= 0) delete next[slug]; else next[slug] = qty;
    setCart(next);
    localStorage.setItem("pa_cart", JSON.stringify(next));
  }

  async function checkout() {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email, name, payment,
          items: lines.map((l) => ({ slug: l.app.slug, qty: l.qty })),
        }),
      });
      const data: CheckoutResult = await res.json();
      setResult(data);
      if (data.ok) {
        localStorage.setItem("pa_cart", JSON.stringify({}));
        setCart({});
      }
    } catch {
      setResult({ ok: false, error: "Gagal terhubung ke server" });
    } finally {
      setLoading(false);
    }
  }

  if (result?.ok) {
    return (
      <div className="glass rounded-3xl p-10 text-center">
        <p className="text-4xl">🎉</p>
        <h2 className="mt-4 text-2xl font-bold">Pesanan Berhasil Dibuat!</h2>
        <p className="mt-2 text-white/60">Order ID: <strong className="gradient-text">{result.orderId}</strong></p>
        <p className="mt-2 text-sm text-white/60">
          Instruksi pembayaran ({payment === "qris" ? "QRIS" : payment === "transfer" ? "Transfer bank" : "E-wallet"}) telah dikirim ke {email}.
          Kode lisensi dikirim otomatis setelah pembayaran terverifikasi.
        </p>
        <Link href="/" className="btn-primary mt-6 inline-block rounded-xl px-6 py-3 font-semibold">Kembali ke Katalog</Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="glass rounded-3xl p-10 text-center text-white/60">
        <p className="text-4xl">🛒</p>
        <p className="mt-4">Keranjang masih kosong.</p>
        <Link href="/" className="btn-primary mt-6 inline-block rounded-xl px-6 py-3 font-semibold text-white">Jelajahi Katalog</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-5">
      {/* Items */}
      <div className="space-y-4 md:col-span-3">
        {lines.map(({ app, qty }) => (
          <div key={app.slug} className="glass flex items-center gap-4 rounded-2xl p-4">
            <AppIcon initials={app.icon} gradient={app.gradient} size={48} />
            <div className="min-w-0 flex-1">
              <Link href={`/apps/${app.slug}`} className="font-semibold hover:text-indigo-300">{app.name}</Link>
              <p className="text-xs text-white/50">{formatIDR(app.price)} / lisensi</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setQty(app.slug, qty - 1)} className="h-8 w-8 rounded-lg bg-white/5 hover:bg-white/10" aria-label="Kurangi">−</button>
              <span className="w-6 text-center">{qty}</span>
              <button onClick={() => setQty(app.slug, Math.min(10, qty + 1))} className="h-8 w-8 rounded-lg bg-white/5 hover:bg-white/10" aria-label="Tambah">+</button>
            </div>
            <p className="w-28 text-right font-semibold">{formatIDR(app.price * qty)}</p>
          </div>
        ))}
      </div>

      {/* Summary & checkout */}
      <div className="glass h-fit rounded-2xl p-6 md:col-span-2">
        <h2 className="font-semibold">Ringkasan</h2>
        <dl className="mt-4 space-y-2 text-sm text-white/70">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatIDR(subtotal)}</dd></div>
          <div className="flex justify-between text-emerald-400"><dt>Diskon HEMAT10 (10%)</dt><dd>−{formatIDR(discount)}</dd></div>
          <div className="flex justify-between"><dt>PPN 11%</dt><dd>{formatIDR(tax)}</dd></div>
          <div className="flex justify-between border-t border-white/10 pt-3 text-base font-bold text-white"><dt>Total</dt><dd className="gradient-text">{formatIDR(total)}</dd></div>
        </dl>

        <div className="mt-5 space-y-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama lengkap"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-indigo-400" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email untuk kirim lisensi"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-indigo-400" />
          <select value={payment} onChange={(e) => setPayment(e.target.value as typeof payment)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-indigo-400">
            <option value="qris">QRIS</option>
            <option value="transfer">Transfer Bank</option>
            <option value="ewallet">E-Wallet</option>
          </select>
          {result && !result.ok && <p className="text-sm text-red-400">{result.error}</p>}
          <button onClick={checkout} disabled={loading} className="btn-primary w-full rounded-xl py-3 font-semibold disabled:opacity-50">
            {loading ? "Memproses…" : "Checkout Sekarang"}
          </button>
        </div>
      </div>
    </div>
  );
}
