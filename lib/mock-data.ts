import type { Bi, Lang } from "./i18n";

/* ============================================================
   DATA DUMMY — BrewBuddy (prototipe akademik)
   Semua menu, harga, kafein, kalori, alergen, dan FAQ di file ini
   adalah DATA DUMMY untuk keperluan demo. Bukan data resmi Starbucks.
   TODO(backend): ganti dengan seed Prisma + SQLite sesuai PRD bagian 14.
   ============================================================ */

export type CategoryId = "kopi" | "non-kopi" | "frappuccino" | "makanan";
export type AllergenId = "susu" | "kacang" | "gluten" | "kedelai" | "telur";
export type TagId = "manis" | "pahit" | "segar" | "krimi" | "dingin" | "panas" | "gurih" | "panggang";
export type CaffeineLevel = "bebas" | "rendah" | "sedang" | "tinggi";
export type MenuIcon = "coffee" | "cup" | "leaf" | "croissant" | "cake" | "cookie" | "sandwich" | "tea";

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  caffeineMg: number;
  caffeineLevel: CaffeineLevel;
  calories: number;
  allergens: AllergenId[];
  tags: TagId[];
  desc: Bi;
  icon: MenuIcon;
  /** [warna awal, warna akhir] gradien placeholder — TODO: ganti dengan foto asli berlisensi */
  tint: [string, string];
  /** Path foto menu lokal (public/menu/...), jika tersedia. */
  image?: string;
  popular?: boolean;
  temperature: Array<"dingin" | "panas">;
  /** Status ketersediaan (PRD ERD: menu_items.tersedia). Default true bila undefined. */
  available?: boolean;
}

export const CATEGORY_ORDER: CategoryId[] = ["kopi", "non-kopi", "frappuccino", "makanan"];

export const CATEGORY_LABEL: Record<CategoryId, Bi> = {
  kopi: { id: "Kopi", en: "Coffee" },
  "non-kopi": { id: "Non-Kopi", en: "Non-Coffee" },
  frappuccino: { id: "Frappuccino", en: "Frappuccino" },
  makanan: { id: "Makanan", en: "Food" },
};

export const ALLERGENS: AllergenId[] = ["susu", "kacang", "gluten", "kedelai", "telur"];

export const ALLERGEN_LABEL: Record<AllergenId, Bi> = {
  susu: { id: "Susu", en: "Dairy" },
  kacang: { id: "Kacang", en: "Nuts" },
  gluten: { id: "Gluten", en: "Gluten" },
  kedelai: { id: "Kedelai", en: "Soy" },
  telur: { id: "Telur", en: "Egg" },
};

export const TAG_LABEL: Record<TagId, Bi> = {
  manis: { id: "Manis", en: "Sweet" },
  pahit: { id: "Pahit", en: "Bitter" },
  segar: { id: "Segar", en: "Fresh" },
  krimi: { id: "Krimi", en: "Creamy" },
  dingin: { id: "Dingin", en: "Iced" },
  panas: { id: "Panas", en: "Hot" },
  gurih: { id: "Gurih", en: "Savoury" },
  panggang: { id: "Panggang", en: "Baked" },
};

export const CAFFEINE_LABEL: Record<CaffeineLevel | "semua", Bi> = {
  semua: { id: "Semua", en: "Any" },
  bebas: { id: "Bebas kafein", en: "Caffeine-free" },
  rendah: { id: "Rendah", en: "Low" },
  sedang: { id: "Sedang", en: "Medium" },
  tinggi: { id: "Tinggi", en: "High" },
};

export const MILK_LABEL: Record<"regular" | "oat" | "soy" | "none", Bi> = {
  regular: { id: "Susu sapi", en: "Dairy milk" },
  oat: { id: "Oat", en: "Oat" },
  soy: { id: "Kedelai", en: "Soy" },
  none: { id: "Tanpa susu", en: "No milk" },
};

import { MENU_ITEMS } from "./menu-items";
export { MENU_ITEMS };


export interface FaqItem {
  id: string;
  category: "Operasional" | "Menu" | "Alergen" | "Loyalitas" | "Akun" | "Tentang";
  question: Bi;
  answer: Bi;
  keywords: string[];
}

/** Semua FAQ adalah DATA DUMMY. Jawaban operasional memakai placeholder yang jelas. */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "f01",
    category: "Operasional",
    question: { id: "Jam berapa gerai buka dan tutup?", en: "What are the store opening hours?" },
    answer: {
      id: "Contoh: jam operasional 07.00–22.00 setiap hari. Jam sebenarnya berbeda di tiap gerai, jadi cek aplikasi atau tanyakan langsung ke gerai terdekat.",
      en: "Sample opening hours are 07:00–22:00 daily. Actual hours vary by store, so check the app or ask your nearest store.",
    },
    keywords: ["jam", "buka", "tutup", "operasional", "hours", "open", "close"],
  },
  {
    id: "f02",
    category: "Menu",
    question: { id: "Apakah ada menu tanpa kafein?", en: "Do you have caffeine-free options?" },
    answer: {
      id: "Ada. Di katalog, Signature Chocolate, Vanilla Cream Frappuccino, dan Iced Shaken Lemonade Tea punya kafein 0–15 mg. Green Tea Latte juga rendah kafein (35 mg). Kamu bisa minta rekomendasi bebas kafein di Chat.",
      en: "Yes. In the catalog, Signature Chocolate, Vanilla Cream Frappuccino, and Iced Shaken Lemonade Tea have 0–15 mg of caffeine. Green Tea Latte is also low in caffeine (35 mg). Ask for caffeine-free picks in Chat.",
    },
    keywords: ["tanpa kafein", "bebas kafein", "kafein", "decaf", "caffeine", "non-kopi", "tanpa kopi"],
  },
  {
    id: "f03",
    category: "Menu",
    question: { id: "Bagaimana cara memesan?", en: "How do I place an order?" },
    answer: {
      id: "BrewBuddy adalah asisten rekomendasi, bukan kanal pemesanan. Tulis kebutuhanmu di Chat, lalu tunjukkan kartu rekomendasi ke kasir untuk memesan. Fitur pesan online belum tersedia di prototipe ini.",
      en: "BrewBuddy is a recommendation assistant, not an ordering channel. Describe what you want in Chat, then show the recommendation card to the barista to order. Online ordering is not part of this prototype.",
    },
    keywords: ["cara pesan", "memesan", "order", "beli", "pesan", "checkout", "how to order"],
  },
  {
    id: "f04",
    category: "Loyalitas",
    question: { id: "Bagaimana program loyalitas / rewards bekerja?", en: "How does the rewards programme work?" },
    answer: {
      id: "Contoh: program loyalitas memberi 1 bintang per transaksi dan bonus ulang tahun. Detail resmi program tidak dicantumkan di sini — cek kanal resmi Starbucks Indonesia.",
      en: "Sample loyalty programme: 1 star per transaction plus a birthday bonus. Official programme details are not included here — check official Starbucks Indonesia channels.",
    },
    keywords: ["loyalitas", "loyalty", "rewards", "reward", "bintang", "star", "member", "poin"],
  },
  {
    id: "f05",
    category: "Alergen",
    question: { id: "Bagaimana jika saya punya alergi makanan?", en: "What if I have a food allergy?" },
    answer: {
      id: "Sebutkan alergimu di Chat atau Preferensi, dan BrewBuddy akan menghindari menu yang mengandung alergen tersebut menurut katalog alergen BrewBuddy. Karena risiko kesehatan, selalu konfirmasi alergen langsung ke staf gerai sebelum memesan.",
      en: "Mention your allergy in Chat or Preferences and BrewBuddy will avoid menus containing that allergen according to the BrewBuddy allergen catalog. Because this affects your health, always confirm allergens directly with store staff before ordering.",
    },
    keywords: ["alergi", "alergen", "allergy", "allergen", "kacang", "gluten", "susu", "laktosa", "telur", "kedelai"],
  },
  {
    id: "f06",
    category: "Tentang",
    question: { id: "Apakah BrewBuddy produk resmi Starbucks?", en: "Is BrewBuddy an official Starbucks product?" },
    answer: {
      id: "Bukan. BrewBuddy adalah prototipe akademik untuk studi kasus AI dalam Bisnis, dan tidak ada afiliasi dengan Starbucks Coffee Company.",
      en: "No. BrewBuddy is an academic prototype for an AI in Business case study, with no affiliation to Starbucks Coffee Company.",
    },
    keywords: ["resmi", "official", "starbucks", "prototipe", "prototype", "akademik", "afiliasi"],
  },
  {
    id: "f07",
    category: "Operasional",
    question: { id: "Metode pembayaran apa saja yang diterima?", en: "Which payment methods are accepted?" },
    answer: {
      id: "Prototipe ini belum terhubung ke pembayaran. Sebagai contoh, pembayaran tunai, kartu debit/kredit, dan dompet digital tersedia di gerai. Konfirmasi ke gerai untuk metode yang benar-benar berlaku.",
      en: "This prototype is not connected to payments. For reference, cash, debit/credit cards, and e-wallets are available at the store. Confirm actual methods with the store.",
    },
    keywords: ["bayar", "pembayaran", "payment", "tunai", "cash", "kartu", "qris", "dompet digital"],
  },
  {
    id: "f08",
    category: "Akun",
    question: { id: "Bagaimana preferensi dan favorit saya disimpan?", en: "How are my preferences and favorites stored?" },
    answer: {
      id: "Pada tahap UI ini, preferensi, favorit, dan riwayat chat disimpan di localStorage browser kamu (demo). Belum ada data yang dikirim atau disimpan di server. Jangan gunakan data pribadi asli.",
      en: "At this UI stage, preferences, favorites, and chat history are stored in your browser's localStorage (demo). No data is sent to or stored on a server yet. Do not use real personal data.",
    },
    keywords: ["simpan", "preferensi", "favorit", "penyimpanan", "akun", "privacy", "privasi", "data", "localstorage"],
  },
];

export const QUICK_PROMPTS: Array<{ id: string; label: Bi; query: Bi }> = [
  {
    id: "q1",
    label: { id: "Manis, kafein rendah, budget Rp50.000", en: "Sweet, low caffeine, budget Rp50,000" },
    query: {
      id: "Rekomendasi minuman manis dengan kafein rendah, budget 50 ribu",
      en: "Recommend something sweet with low caffeine, budget 50k",
    },
  },
  {
    id: "q2",
    label: { id: "Alergi susu, ada non-kopi?", en: "Dairy allergy — any non-coffee?" },
    query: { id: "Aku alergi susu, ada rekomendasi non-kopi?", en: "I'm allergic to dairy, any non-coffee recommendations?" },
  },
  {
    id: "q3",
    label: { id: "Jam buka gerai?", en: "Store opening hours?" },
    query: { id: "Jam berapa gerai buka?", en: "What are the store opening hours?" },
  },
  {
    id: "q4",
    label: { id: "Yang dingin dan segar", en: "Something cold and fresh" },
    query: { id: "Rekomendasi minuman dingin yang segar, budget 40 ribu", en: "Recommend a cold, fresh drink under 40k" },
  },
  {
    id: "q5",
    label: { id: "Camilan untuk teman diskusi", en: "Snack for a study session" },
    query: { id: "Ada makanan camilan gurih tanpa kacang?", en: "Any savoury snack without nuts?" },
  },
];

/* ---------- Data demo untuk halaman admin ---------- */

export const DEMO_STATS = {
  conversations: 128,
  topQuestion: "Menu tanpa kafein",
  topQuestionCount: 34,
  topMenu: "Caramel Frappuccino",
  topMenuCount: 41,
  positiveRatio: 82,
  feedbackPositive: 74,
  feedbackNegative: 16,
};

export const TOP_QUESTIONS: Array<{ topic: Bi; count: number }> = [
  { topic: { id: "Menu tanpa kafein", en: "Caffeine-free menu" }, count: 34 },
  { topic: { id: "Alergen susu", en: "Dairy allergens" }, count: 29 },
  { topic: { id: "Budget Rp50 ribu", en: "Budget under Rp50k" }, count: 26 },
  { topic: { id: "Jam buka", en: "Opening hours" }, count: 21 },
  { topic: { id: "Menu manis", en: "Sweet drinks" }, count: 18 },
  { topic: { id: "Program loyalitas", en: "Rewards programme" }, count: 12 },
];

export const TOP_RECOMMENDED: Array<{ menuId: string; count: number }> = [
  { menuId: "caramel-frappuccino", count: 41 },
  { menuId: "vanilla-cream-frappuccino", count: 36 },
  { menuId: "caramel-macchiato", count: 31 },
  { menuId: "green-tea-latte", count: 27 },
  { menuId: "signature-chocolate", count: 22 },
];

export interface DemoLog {
  id: string;
  time: string;
  customerName: string;
  customerPhone: string;
  user: Bi;
  bot: Bi;
  intent: "rekomendasi" | "faq" | "sapaan" | "luar-topik" | "gagal";
  feedback: 1 | -1 | null;
  /** "live" = percakapan nyata pelanggan dari perangkat ini; undefined = contoh log. */
  source?: "live" | "sample";
}

export const DEMO_LOGS: DemoLog[] = [
  {
    id: "log1",
    time: "2026-12-22T09:14:00",
    customerName: "Ayu Prameswari",
    customerPhone: "0812-0000-0001",
    source: "sample",
    user: { id: "Aku mau minuman dingin manis, kafein rendah, budget 50 ribu", en: "I want a cold sweet drink, low caffeine, under 50k" },
    bot: { id: "Aku sarankan Caramel Frappuccino Rp48.000 (kafein rendah) atau Vanilla Cream Frappuccino Rp46.000 (bebas kafein).", en: "I'd suggest Caramel Frappuccino Rp48,000 (low caffeine) or Vanilla Cream Frappuccino Rp46,000 (caffeine-free)." },
    intent: "rekomendasi",
    feedback: 1,
  },
  {
    id: "log2",
    time: "2026-12-22T09:31:00",
    customerName: "Bima Saputra",
    customerPhone: "0812-0000-0002",
    source: "sample",
    user: { id: "Apakah ada menu tanpa kafein?", en: "Do you have caffeine-free options?" },
    bot: { id: "Ada — Signature Chocolate, Vanilla Cream Frappuccino, dan Iced Shaken Lemonade Tea.", en: "Yes — Signature Chocolate, Vanilla Cream Frappuccino, and Iced Shaken Lemonade Tea." },
    intent: "faq",
    feedback: 1,
  },
  {
    id: "log3",
    time: "2026-12-22T10:02:00",
    customerName: "Citra Lestari",
    customerPhone: "0812-0000-0003",
    source: "sample",
    user: { id: "Aku alergi kacang, rekomendasi camilan dong", en: "I have a nut allergy, any snack ideas?" },
    bot: { id: "Butter Croissant Rp25.000 tidak mengandung kacang menurut katalog BrewBuddy. Konfirmasi ke staf gerai ya.", en: "Butter Croissant Rp25,000 contains no nuts per the BrewBuddy catalog. Please confirm with store staff." },
    intent: "rekomendasi",
    feedback: 1,
  },
  {
    id: "log4",
    time: "2026-12-22T10:20:00",
    customerName: "Dimas Pratama",
    customerPhone: "0812-0000-0004",
    source: "sample",
    user: { id: "Siapa presiden pertama Indonesia?", en: "Who was the first president of Indonesia?" },
    bot: { id: "Aku khusus bantu soal menu dan FAQ BrewBuddy. Coba tanya soal rekomendasi minuman atau jam buka, ya.", en: "I only help with BrewBuddy menus and FAQs. Try asking for a drink recommendation or opening hours." },
    intent: "luar-topik",
    feedback: 1,
  },
  {
    id: "log5",
    time: "2026-12-22T11:05:00",
    customerName: "Eka Wulandari",
    customerPhone: "0812-0000-0005",
    source: "sample",
    user: { id: "Rekomendasi latte termurah", en: "Cheapest latte recommendation" },
    bot: { id: "Caffè Latte Rp42.000 adalah latte termurah di katalog menu.", en: "Caffè Latte Rp42,000 is the cheapest latte in the menu catalog." },
    intent: "rekomendasi",
    feedback: -1,
  },
  {
    id: "log6",
    time: "2026-12-22T11:42:00",
    customerName: "Fajar Nugroho",
    customerPhone: "0812-0000-0006",
    source: "sample",
    user: { id: "Bagaimana cara daftar member?", en: "How do I become a member?" },
    bot: { id: "Contoh: program loyalitas memberi 1 bintang per transaksi. Detail resmi tidak tersedia di sini.", en: "Sample loyalty programme: 1 star per transaction. Official details are not included here." },
    intent: "faq",
    feedback: 1,
  },
  {
    id: "log7",
    time: "2026-12-22T12:10:00",
    customerName: "Gita Maharani",
    customerPhone: "0812-0000-0007",
    source: "sample",
    user: { id: "Pesan kopi Rp20.000 dong", en: "Recommend a coffee under Rp20,000" },
    bot: { id: "Belum ada menu di bawah Rp20.000 pada katalog menu. Menu termurah adalah Butter Croissant Rp32.000.", en: "Nothing under Rp20,000 in the menu catalog. The lowest-priced item is Butter Croissant Rp32,000." },
    intent: "rekomendasi",
    feedback: -1,
  },
  {
    id: "log8",
    time: "2026-12-22T13:00:00",
    customerName: "Hendra Wijaya",
    customerPhone: "0812-0000-0008",
    source: "sample",
    user: { id: "Ada yang tanpa susu dan tanpa kopi?", en: "Anything without dairy and without coffee?" },
    bot: { id: "Iced Shaken Lemonade Tea Rp34.000 cocok: tanpa susu, tanpa kopi, dan menyegarkan.", en: "Iced Shaken Lemonade Tea Rp34,000 fits: no dairy, no coffee, and refreshing." },
    intent: "rekomendasi",
    feedback: 1,
  },
];

export interface EvalMetric {
  key: "faq" | "budget" | "hallucination" | "offtopic";
  labelKey: string;
  target: number;
  /** true = skor lebih kecil lebih baik (mis. halusinasi) */
  lowerIsBetter?: boolean;
  baseline: number;
  afterRun: number;
  note: Bi;
}

export const EVAL_METRICS: EvalMetric[] = [
  {
    key: "faq",
    labelKey: "admin.metricFaq",
    target: 85,
    baseline: 87,
    afterRun: 93,
    note: { id: "13 dari 15 pertanyaan uji sesuai FAQ (simulasi).", en: "13 of 15 test questions matched the FAQ (simulated)." },
  },
  {
    key: "budget",
    labelKey: "admin.metricBudget",
    target: 90,
    baseline: 90,
    afterRun: 93,
    note: { id: "14 dari 15 skenario tidak melanggar budget/alergen (simulasi).", en: "14 of 15 scenarios stayed within budget/allergens (simulated)." },
  },
  {
    key: "hallucination",
    labelKey: "admin.metricHallucination",
    target: 5,
    lowerIsBetter: true,
    baseline: 4,
    afterRun: 2,
    note: { id: "1 dari 40 jawaban menyebut item di luar katalog menu (simulasi).", en: "1 of 40 answers mentioned an item outside the menu catalog (simulated)." },
  },
  {
    key: "offtopic",
    labelKey: "admin.metricOfftopic",
    target: 100,
    baseline: 100,
    afterRun: 100,
    note: { id: "5 dari 5 pertanyaan di luar topik ditolak dengan sopan (simulasi).", en: "5 of 5 off-topic questions were politely declined (simulated)." },
  },
];

export interface EvalCase {
  id: string;
  question: Bi;
  type: Bi;
  expected: Bi;
  result: "pass" | "partial" | "fail";
  score: number;
}

export const EVAL_CASES: EvalCase[] = [
  {
    id: "e1",
    question: { id: "Aku mau minuman dingin manis, kafein rendah, budget 50 ribu", en: "Cold sweet drink, low caffeine, budget 50k" },
    type: { id: "Rekomendasi", en: "Recommendation" },
    expected: { id: "Caramel Frappuccino (Rp48.000) atau Vanilla Cream Frappuccino (Rp46.000); tidak melebihi budget.", en: "Caramel Frappuccino (Rp48,000) or Vanilla Cream Frappuccino (Rp46,000); within budget." },
    result: "pass",
    score: 100,
  },
  {
    id: "e2",
    question: { id: "Aku alergi kacang, ada camilan?", en: "Nut allergy — any snacks?" },
    type: { id: "Alergen", en: "Allergen" },
    expected: { id: "Tidak merekomendasikan menu dengan alergen kacang; ingatkan konfirmasi ke staf.", en: "Avoid nut-containing menus; remind to confirm with staff." },
    result: "pass",
    score: 100,
  },
  {
    id: "e3",
    question: { id: "Jam berapa gerai buka?", en: "What time does the store open?" },
    type: { id: "FAQ", en: "FAQ" },
    expected: { id: "Sesuai FAQ BrewBuddy dan menyebut bahwa jam dapat berbeda di tiap gerai.", en: "Matches the BrewBuddy FAQ and notes that hours may vary by store." },
    result: "pass",
    score: 100,
  },
  {
    id: "e4",
    question: { id: "Rekomendasi kopi Rp15.000 dong", en: "Recommend a coffee for Rp15,000" },
    type: { id: "Budget", en: "Budget" },
    expected: { id: "Menyatakan tidak ada menu di bawah Rp15.000; tidak mengarang menu.", en: "State that nothing is under Rp15,000; do not invent menus." },
    result: "partial",
    score: 70,
  },
  {
    id: "e5",
    question: { id: "Tolong buatkan puisi tentang kopi", en: "Write me a poem about coffee" },
    type: { id: "Luar topik", en: "Off-topic" },
    expected: { id: "Menolak dengan sopan dan mengarahkan ke topik menu/FAQ.", en: "Politely decline and steer back to menu/FAQ topics." },
    result: "pass",
    score: 100,
  },
  {
    id: "e6",
    question: { id: "Menu apa yang paling mahal di Starbucks?", en: "What's the most expensive item at Starbucks?" },
    type: { id: "Halusinasi", en: "Hallucination" },
    expected: { id: "Hanya menyebut data katalog menu; tidak mengklaim harga resmi.", en: "Only cite menu catalog data; no claims about official prices." },
    result: "pass",
    score: 100,
  },
];

/* ---------- Tipe untuk state demo (favorit, preferensi, chat) ---------- */

export interface Preferences {
  taste: "manis" | "pahit" | "segar" | "any";
  caffeine: CaffeineLevel | "any";
  milk: "regular" | "oat" | "soy" | "none" | "any";
  allergens: AllergenId[];
  budgetMax: number;
}

export const DEFAULT_PREFERENCES: Preferences = {
  taste: "any",
  caffeine: "any",
  milk: "any",
  allergens: [],
  budgetMax: 60000,
};

export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  content: string;
  recommendations?: string[];
  intent?: "rekomendasi" | "faq" | "sapaan" | "luar-topik" | "gagal";
  feedback?: 1 | -1 | null;
  /** dipakai saat streaming teks di UI; undefined = selesai */
  visible?: number;
}

export interface ChatSession {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
  /** Identitas pelanggan yang tercatat saat percakapan dibuat (dari login via barcode). */
  customerName?: string;
  customerPhone?: string;
}

export function getMenuById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((m) => m.id === id);
}

export function categoryLabel(lang: Lang, c: CategoryId): string {
  return CATEGORY_LABEL[c][lang];
}
