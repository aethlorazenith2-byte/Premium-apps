# PremiumApps — Marketplace Jual Beli Aplikasi Premium

Marketplace aplikasi premium: katalog, filter kategori, keranjang, dan checkout.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # production server
npm run type-check
```

## Struktur

- `src/app/` — halaman (home, /apps/[slug], /cart) + API routes (`/api/products`, `/api/checkout`)
- `src/components/` — komponen UI reusable
- `src/lib/` — data produk & logika keranjang/checkout
