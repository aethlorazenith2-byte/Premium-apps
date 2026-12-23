import Link from "next/link";

export default function Header({ cartCount = 0 }: { cartCount?: number }) {
  return (
    <header className="glass sticky top-0 z-50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold">
          Premium<span className="gradient-text">Apps</span>
        </Link>
        <div className="flex items-center gap-6 text-sm">
          <Link href="/#katalog" className="text-white/70 hover:text-white">Katalog</Link>
          <Link href="/#kenapa" className="text-white/70 hover:text-white">Keunggulan</Link>
          <Link href="/cart" className="btn-primary rounded-lg px-4 py-2 font-semibold">
            Keranjang{cartCount > 0 ? ` (${cartCount})` : ""}
          </Link>
        </div>
      </nav>
    </header>
  );
}
