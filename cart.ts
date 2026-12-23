export interface CartLine { slug: string; qty: number; }

export function calcTotals(lines: CartLine[], priceOf: (slug: string) => number | undefined) {
  const valid = lines.filter((l) => l.qty > 0 && priceOf(l.slug) !== undefined);
  const subtotal = valid.reduce((sum, l) => sum + (priceOf(l.slug) as number) * l.qty, 0);
  const discount = Math.round(subtotal * 0.1); // promo member 10%
  const tax = Math.round((subtotal - discount) * 0.11); // PPN 11%
  const total = subtotal - discount + tax;
  return { valid, subtotal, discount, tax, total };
}
