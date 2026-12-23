import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import CartClient from "@/components/sections/CartClient";

export const metadata = { title: "Keranjang — PremiumApps" };

export default function CartPage() {
  return (
    <div>
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-12">
        <h1 className="mb-8 text-3xl font-bold">Keranjang Belanja</h1>
        <CartClient />
      </main>
      <Footer />
    </div>
  );
}
