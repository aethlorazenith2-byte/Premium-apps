'use client';

import { useRouter } from "next/navigation";
import { useState } from "react";

const KEY = "pa_cart";

export function readCart(): Record<string, number> {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem(KEY) ?? "{}"); } catch { return {}; }
}

export default function AddToCartButton({ slug, name }: { slug: string; name: string }) {
  const router = useRouter();
  const [added, setAdded] = useState(false);

  function add() {
    const cart = readCart();
    cart[slug] = (cart[slug] ?? 0) + 1;
    localStorage.setItem(KEY, JSON.stringify(cart));
    setAdded(true);
    setTimeout(() => router.push("/cart"), 600);
  }

  return (
    <button onClick={add} className="btn-primary mt-4 w-full rounded-xl px-6 py-3 font-semibold">
      {added ? "Ditambahkan ✓" : `Beli ${name}`}
    </button>
  );
}
