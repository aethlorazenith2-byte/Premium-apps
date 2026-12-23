import { NextResponse } from "next/server";
import { z } from "zod";
import { getApp } from "@/lib/data";
import { calcTotals } from "@/lib/cart";

const checkoutSchema = z.object({
  email: z.string().email("Email tidak valid"),
  name: z.string().min(2, "Nama minimal 2 karakter"),
  payment: z.enum(["transfer", "qris", "ewallet"]),
  items: z.array(z.object({ slug: z.string(), qty: z.number().int().min(1).max(10) })).min(1, "Keranjang kosong"),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Body JSON tidak valid" }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Data tidak valid" }, { status: 400 });
  }

  const lines = parsed.data.items.map((it) => {
    const app = getApp(it.slug);
    return { ...it, unitPrice: app?.price ?? 0, name: app?.name ?? it.slug };
  });
  const totals = calcTotals(lines, (slug) => getApp(slug)?.price);
  if (totals.valid.length !== lines.length) {
    return NextResponse.json({ ok: false, error: "Ada produk yang tidak ditemukan" }, { status: 400 });
  }

  const orderId = `PA-${Date.now().toString(36).toUpperCase()}`;
  return NextResponse.json({
    ok: true,
    orderId,
    email: parsed.data.email,
    name: parsed.data.name,
    payment: parsed.data.payment,
    lines,
    ...totals,
  });
}
