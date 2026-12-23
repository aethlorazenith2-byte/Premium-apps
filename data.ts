export type Category = "Produktivitas" | "Kreatif" | "Keamanan" | "Utilitas" | "Pengembangan";

export interface AppItem {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: Category;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  downloads: string;
  version: string;
  icon: string; // emoji-free: initials badge color pair
  gradient: [string, string];
  features: string[];
  featured?: boolean;
}

export const APPS: AppItem[] = [
  {
    slug: "notenova-pro",
    name: "NoteNova Pro",
    tagline: "Catatan pintar dengan AI summarizer bawaan",
    description:
      "NoteNova Pro adalah aplikasi pencatatan berbasis cloud dengan ringkasan otomatis bertenaga AI, tag hierarkis, pencarian instan lintas dokumen, dan kolaborasi real-time. Cocok untuk pelajar, penulis, dan pekerja profesional yang ingin semua ide tersinkron di semua perangkat.",
    category: "Produktivitas",
    price: 149000,
    originalPrice: 249000,
    rating: 4.8,
    reviews: 2314,
    downloads: "120rb+",
    version: "3.2.1",
    icon: "NN",
    gradient: ["#7c5cff", "#4a90ff"],
    features: ["AI summarizer & auto-tag", "Sinkronisasi 5 perangkat", "Ekspor PDF/Markdown/DOCX", "Mode offline penuh", "Kolaborasi real-time"],
    featured: true,
  },
  {
    slug: "pixelforge-studio",
    name: "PixelForge Studio",
    tagline: "Editor foto & desain grafis kelas profesional",
    description:
      "PixelForge Studio membawa tools editing setara desktop ke web dan mobile: layer non-destruktif, mask pintar, 200+ filter non-AI, dan preset warna sinematik. File PSD/RAW didukung penuh dengan performa render GPU.",
    category: "Kreatif",
    price: 299000,
    originalPrice: 499000,
    rating: 4.7,
    reviews: 1876,
    downloads: "85rb+",
    version: "7.0.4",
    icon: "PF",
    gradient: ["#ff5c8a", "#ff9a5c"],
    features: ["Layer & mask non-destruktif", "Dukungan PSD & RAW", "200+ filter profesional", "Render GPU加速", "Preset sinematik"],
    featured: true,
  },
  {
    slug: "vaultguard",
    name: "VaultGuard",
    tagline: "Password manager & enkripsi end-to-end",
    description:
      "VaultGuard menyimpan password, kartu, dan dokumen sensitif dengan enkripsi AES-256 zero-knowledge. Dilengkapi audit kebocoran data, generator passphrase, dan autofill di semua browser.",
    category: "Keamanan",
    price: 199000,
    originalPrice: 319000,
    rating: 4.9,
    reviews: 3208,
    downloads: "210rb+",
    version: "5.1.0",
    icon: "VG",
    gradient: ["#00d4ff", "#00ff9d"],
    features: ["Enkripsi AES-256 zero-knowledge", "Audit kebocoran data", "Autofill semua browser", "2FA & passkey bawaan", "Backup darurat"],
    featured: true,
  },
  {
    slug: "focusflow",
    name: "FocusFlow",
    tagline: "Pomodoro, task manager & pelacak fokus",
    description:
      "FocusFlow menggabungkan teknik Pomodoro, kanban ringan, dan analitik fokus harian. Blokir distraksi, atur sesi kerja, dan lihat laporan produktivitas mingguan dalam satu aplikasi.",
    category: "Produktivitas",
    price: 89000,
    originalPrice: 149000,
    rating: 4.6,
    reviews: 954,
    downloads: "60rb+",
    version: "2.4.7",
    icon: "FF",
    gradient: ["#5cff9d", "#00d4ff"],
    features: ["Timer Pomodoro adaptif", "Kanban & kalender", "Blokir distraksi", "Laporan produktivitas", "Integrasi Google Calendar"],
  },
  {
    slug: "codecatalyst",
    name: "CodeCatalyst IDE",
    tagline: "Code editor cloud dengan AI autocomplete",
    description:
      "CodeCatalyst IDE berjalan penuh di browser dengan terminal, debugger, dan ekstensi VS Code. Autocomplete kontekstual memahami seluruh repo, bukan cuma file aktif.",
    category: "Pengembangan",
    price: 349000,
    originalPrice: 549000,
    rating: 4.8,
    reviews: 1420,
    downloads: "45rb+",
    version: "1.9.2",
    icon: "CC",
    gradient: ["#7c5cff", "#ff5cb8"],
    features: ["Terminal & debugger cloud", "Kompatibel ekstensi VS Code", "Autocomplete konteks repo", "Preview live & pair coding", "SSH ke server sendiri"],
  },
  {
    slug: "cleanly",
    name: "Cleanly Optimizer",
    tagline: "Bersihkan junk file & percepat perangkat",
    description:
      "Cleanly memindai cache, file duplikat, dan app memakan baterai, lalu membereskan dalam satu ketukan. Monitor suhu dan RAM real-time membuat perangkat tetap ngebut.",
    category: "Utilitas",
    price: 69000,
    originalPrice: 119000,
    rating: 4.5,
    reviews: 2740,
    downloads: "300rb+",
    version: "4.3.0",
    icon: "CO",
    gradient: ["#ffc95c", "#ff8a5c"],
    features: ["Pemindai junk & duplikat", "Optimizer baterai", "Monitor RAM & suhu", "App manager pintar", "Jadwal pembersihan otomatis"],
  },
  {
    slug: "streamdeckx",
    name: "StreamDeckX",
    tagline: "Studio streaming lengkap dalam satu app",
    description:
      "StreamDeckX menggabungkan encoder, mixer audio, overlay, dan multi-platform simulcast. Encoding hardware NVENC/QuickSync membuat streaming 1080p60 tetap stabil.",
    category: "Kreatif",
    price: 259000,
    originalPrice: 399000,
    rating: 4.7,
    reviews: 1103,
    downloads: "70rb+",
    version: "6.2.1",
    icon: "SD",
    gradient: ["#ff5c5c", "#b85cff"],
    features: ["Multi-platform simulcast", "Mixer audio & noise gate", "Overlay & alert builder", "Encoding NVENC/QuickSync", "Rekam lokal backup"],
  },
  {
    slug: "netshield-vpn",
    name: "NetShield VPN",
    tagline: "VPN cepat tanpa log di 90+ negara",
    description:
      "NetShield VPN menawarkan 5.000+ server di 90+ negara dengan protokol WireGuard, kill switch, dan split tunneling. Kebijakan tanpa log telah diaudit independen.",
    category: "Keamanan",
    price: 179000,
    originalPrice: 289000,
    rating: 4.6,
    reviews: 1990,
    downloads: "150rb+",
    version: "8.0.3",
    icon: "NS",
    gradient: ["#5c7cff", "#5cffd4"],
    features: ["5.000+ server, 90+ negara", "Protokol WireGuard", "Kill switch & split tunneling", "Audit tanpa log", "5 perangkat serentak"],
  },
];

export const CATEGORIES: ("Semua" | Category)[] = ["Semua", "Produktivitas", "Kreatif", "Keamanan", "Utilitas", "Pengembangan"];

export function formatIDR(value: number): string {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
}

export function getApp(slug: string): AppItem | undefined {
  return APPS.find((a) => a.slug === slug);
}
