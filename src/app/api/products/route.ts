import { NextResponse } from "next/server";
import { APPS, CATEGORIES } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const q = searchParams.get("q")?.toLowerCase();

  let items = APPS;
  if (category && category !== "Semua" && (CATEGORIES as string[]).includes(category)) {
    items = items.filter((a) => a.category === category);
  }
  if (q) {
    items = items.filter((a) => a.name.toLowerCase().includes(q) || a.tagline.toLowerCase().includes(q));
  }
  return NextResponse.json({ count: items.length, items });
}
