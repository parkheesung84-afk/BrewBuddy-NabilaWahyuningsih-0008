import { formatRupiah, greetingKey } from "./utils";
import {
  ALLERGEN_LABEL,
  CAFFEINE_LABEL,
  CATEGORY_LABEL,
  DEFAULT_PREFERENCES,
  FAQ_ITEMS,
  MENU_ITEMS,
  TAG_LABEL,
  type AllergenId,
  type CaffeineLevel,
  type CategoryId,
  type FaqItem,
  type MenuItem,
  type Preferences,
  type TagId,
} from "./mock-data";
import type { Lang } from "./i18n";

export type Intent = "rekomendasi" | "faq" | "sapaan" | "luar-topik" | "gagal";

export interface EngineReply {
  content: string;
  recommendations: string[];
  intent: Intent;
  /** Langkah "thinking" yang ditampilkan bertahap di UI, mengikuti alur pertanyaan. */
  thinking: string[];
}

/** Konteks percakapan sebelumnya agar pertanyaan lanjutan bisa dijawab sesuai alur. */
export interface ConversationContext {
  lastIntent?: Intent;
  lastRecommendationIds?: string[];
}

const CAFFEINE_RANK: Record<CaffeineLevel, number> = { bebas: 0, rendah: 1, sedang: 2, tinggi: 3 };
const RANK_TO_LEVEL: CaffeineLevel[] = ["bebas", "rendah", "sedang", "tinggi"];

export function greetingFor(lang: Lang): string {
  const key = greetingKey();
  const map: Record<Lang, Record<string, string>> = {
    id: {
      morning: "Selamat pagi! Mau kopi apa hari ini?",
      afternoon: "Selamat siang! Butuh asupan kafein atau yang segar?",
      evening: "Selamat sore! Mau ngopi santai atau buruan?",
      night: "Selamat malam! Mau minum apa sebelum istirahat?",
    },
    en: {
      morning: "Good morning! What are we brewing today?",
      afternoon: "Good afternoon! Need a caffeine boost or something fresh?",
      evening: "Good evening! A slow sip or a quick pick?",
      night: "Good night! Something cozy before you rest?",
    },
  };
  const intro = map[lang][key];
  return lang === "id"
    ? `${intro} Ceritakan selera, budget, alergi, atau pertanyaanmu soal menu — aku carikan dari katalog menu.`
    : `${intro} Tell me your taste, budget, allergies, or any menu question — I'll look it up in the menu catalog.`;
}

/** Simulasi fallback ketika layanan LLM gagal (PRD bagian 7 — Keandalan). */
export function fallbackReply(prefs: Preferences, lang: Lang, items: MenuItem[] = MENU_ITEMS): EngineReply {
  const id = lang === "id";
  const available = items.filter((i) => i.popular && !i.allergens.some((a) => prefs.allergens.includes(a)));
  const picks = (available.length ? available : items).slice(0, 3);
  const content = id
    ? "Maaf, layanan AI sedang sibuk sehingga aku belum bisa menyusun jawaban lengkap. Sebagai gantinya, ini menu populer dari katalog menu yang bisa kamu lihat dulu:\n\n" +
      picks.map((p, i) => `${i + 1}. ${p.name} — ${formatRupiah(p.price)}`).join("\n") +
      "\n\nCoba kirim pesanmu lagi sebentar lagi, atau buka halaman Katalog untuk mencari manual."
    : "Sorry, the AI service is busy so I can't compose a full answer yet. In the meantime, here are popular items from the menu catalog:\n\n" +
      picks.map((p, i) => `${i + 1}. ${p.name} — ${formatRupiah(p.price)}`).join("\n") +
      "\n\nTry sending your message again shortly, or open the Menu page to browse manually.";
  return {
    content,
    recommendations: picks.map((p) => p.id),
    intent: "gagal",
    thinking: id
      ? [
          "Menyiapkan jawaban…",
          "Layanan AI sedang sibuk — beralih ke pencarian menu biasa (fallback)…",
          "Mengambil menu populer dari katalog menu…",
        ]
      : [
          "Preparing an answer…",
          "The AI service is busy — switching to plain menu search (fallback)…",
          "Picking popular items from the menu catalog…",
        ],
  };
}

function parseBudget(text: string): number | null {
  const t = text.toLowerCase();
  let m = t.match(/rp\.?\s*([\d][\d.,]*)\s*(ribu|rb|k|jt|juta)?/);
  if (!m) m = t.match(/(?:budget|bujet|maks|max|di bawah|dibawah|kurang dari|under)\s*(?:rp\.?\s*)?([\d][\d.,]*)\s*(ribu|rb|k|jt|juta)?/);
  if (!m) m = t.match(/([\d][\d.,]*)\s*(ribu|rb|k|jt|juta)\b/);
  if (!m) return null;
  const raw = m[1].replace(/[.,](?=\d{3}\b)/g, "");
  let value = Number(raw.replace(",", "."));
  if (!Number.isFinite(value)) return null;
  const unit = m[2];
  if (unit === "jt" || unit === "juta") value *= 1_000_000;
  else if (unit === "ribu" || unit === "rb" || unit === "k") value *= 1_000;
  else if (value <= 500) value *= 1_000;
  return Math.round(value);
}

function detectAllergens(t: string, prefs: Preferences): AllergenId[] {
  const set = new Set<AllergenId>(prefs.allergens);
  if (prefs.milk === "none") set.add("susu");
  if (/(alergi|allerg|tanpa|no |bebas|free|hindari)[^.]*\b(susu|laktosa|dairy|milk)\b|\b(laktosa|dairy-free|lactose)\b/.test(t)) set.add("susu");
  if (/(alergi|allerg|tanpa|no |bebas|free|hindari)[^.]*\b(kacang|nut|nuts|peanut)\b|\b(kacang|peanut)\b/.test(t)) set.add("kacang");
  if (/\b(gluten|terigu|gandum|wheat)\b/.test(t)) set.add("gluten");
  if (/\b(kedelai|soy|soya)\b/.test(t)) set.add("kedelai");
  if (/\b(telur|egg)\b/.test(t)) set.add("telur");
  return [...set];
}

function detectCaffeine(t: string, prefs: Preferences): { rank: number; noCoffee: boolean } {
  let level: CaffeineLevel | "any" = prefs.caffeine;
  let noCoffee = false;
  if (/(bebas kafein|tanpa kafein|decaf|caffeine[- ]?free|no caffeine|0 kafein)/.test(t)) level = "bebas";
  else if (/(kafein rendah|rendah kafein|low caffeine|sedikit kafein|kafein sedikit)/.test(t)) level = "rendah";
  else if (/(kafein tinggi|tinggi kafein|high caffeine|banyak kafein|strong coffee)/.test(t)) level = "tinggi";
  else if (/(kafein sedang|sedang kafein|medium caffeine)/.test(t)) level = "sedang";
  if (/(tanpa kopi|non[- ]?kopi|no coffee|coffee[- ]?free|bukan kopi)/.test(t)) {
    noCoffee = true;
    if (level === "any") level = "bebas";
  }
  return { rank: level === "any" ? 3 : CAFFEINE_RANK[level], noCoffee };
}

function detectCategory(t: string): CategoryId | null {
  if (/(frapp|blended|blender)/.test(t)) return "frappuccino";
  if (/(makanan|camilan|snack|lapar|pastry|roti|kue|dessert|makan dulu)/.test(t)) return "makanan";
  if (/(non[- ]?kopi|tanpa kopi|no coffee|teh|tea\b|matcha|chocolate|cokelat)/.test(t)) return "non-kopi";
  return null;
}

function scoreItem(item: MenuItem, tastes: Set<TagId>, temps: Set<"dingin" | "panas">): number {
  let score = 0;
  tastes.forEach((tag) => {
    if (item.tags.includes(tag)) score += 3;
  });
  temps.forEach((temp) => {
    if (item.temperature.includes(temp)) score += 2;
  });
  if (item.popular) score += 1;
  return score;
}

function findFaq(t: string, faqs: FaqItem[]): { faq: FaqItem; score: number } | null {
  let best: { faq: FaqItem; score: number } | null = null;
  for (const faq of faqs) {
    let score = 0;
    for (const kw of faq.keywords) {
      if (t.includes(kw.toLowerCase())) score += kw.includes(" ") ? 2 : 1;
    }
    if (!best || score > best.score) best = { faq, score };
  }
  return best && best.score > 0 ? best : null;
}

const REC_CUES =
  /(rekomendasi|rekomen|recommend|saran|suggest|\bmau\b|\bingin\b|pengen|pengin|\bcari\b|carikan|bantu pilih|budget|bujet|\brp\s?\d|\d+\s?(ribu|rb|k\b|jt|juta)|manis|pahit|segar|dingin|panas|hangat|kafein|camilan|snack|lapar|ngopi|minum|kopi|latte|frapp|matcha|cokelat|chocolate|teh\b|\btea\b|paling mahal|termurah|termahal|cheapest|most expensive|enak|cocok|yang lain|lainnya|selain itu|opsi lain|pilihan lain|lebih murah|lebih mahal)/;
const OFFTOPIC =
  /(puisi|pantun|lelucon|lawak|jokes?|politik|presiden|cuaca|ramalan|zodiak|python|javascript|koding|coding|matematika|integral|turunan|sejarah|resep masakan|lagu|chord|film|sinetron|sepak ?bola|skor bola|terjemah|translate|caption|esai|essay|makalah|skripsi)/;
const GREETING = /^(hai+|halo+|hello+|hi+|hey+|pagi|siang|sore|malam|selamat (pagi|siang|sore|malam)|assalamu.?alaikum|permisi|tes|test)\b/i;
const THANKS = /(terima ?kasih|makasih|thanks|thank you|thx|oke|okay|sip|mantap)\b/i;
const FOLLOW_UP_CUE =
  /(yang lain|lainnya|selain itu|opsi lain|pilihan lain|other|another|something else|what else|yang tanpa|tanpa susu|tanpa kopi|tanpa kafein|lebih murah|lebih mahal|lebih ringan|lebih kuat|cheaper|more expensive)/;
const ATTRIBUTE_CUE =
  /(susu|kopi|kafein|manis|pahit|segar|dingin|panas|hangat|murah|mahal|hemat|ringan|kuat|buah|teh|tea|matcha|cokelat|chocolate|makanan|camilan|minuman|menu|harga|gula|krim|cream|oat|kedelai|soy|lain|lainnya)/;

function reasonFor(item: MenuItem, ctx: { tastes: Set<TagId>; budget: number; lowCaffeine: boolean; noCoffee: boolean; lang: Lang }): string {
  const r: string[] = [];
  const id = ctx.lang === "id";
  if (ctx.tastes.has("manis") && item.tags.includes("manis")) r.push(id ? "manisnya sesuai seleramu" : "matches your sweet tooth");
  if (ctx.tastes.has("pahit") && item.tags.includes("pahit")) r.push(id ? "rasa pahitnya pas" : "hits the bitter note you want");
  if (ctx.tastes.has("segar") && item.tags.includes("segar")) r.push(id ? "segar dan ringan" : "fresh and light");
  if (item.temperature.includes("dingin") && ctx.tastes.has("dingin")) r.push(id ? "disajikan dingin" : "served cold");
  if (item.temperature.includes("panas") && ctx.tastes.has("panas")) r.push(id ? "disajikan hangat" : "served hot");
  if (ctx.lowCaffeine && CAFFEINE_RANK[item.caffeineLevel] <= 1) r.push(id ? "kafeinnya rendah" : "low in caffeine");
  if (ctx.noCoffee && item.category !== "kopi" && item.caffeineLevel === "bebas") r.push(id ? "tanpa kopi" : "coffee-free");
  if (item.price <= ctx.budget) r.push(id ? `masih di bawah budget ${formatRupiah(ctx.budget)}` : `within your ${formatRupiah(ctx.budget)} budget`);
  if (!r.length) r.push(id ? "populer di katalog menu" : "popular in the menu catalog");
  return r.slice(0, 3).join(", ");
}

export function generateReply(
  inputRaw: string,
  prefs: Preferences = DEFAULT_PREFERENCES,
  lang: Lang = "id",
  items: MenuItem[] = MENU_ITEMS,
  faqs: FaqItem[] = FAQ_ITEMS,
  context: ConversationContext = {}
): EngineReply {
  const input = inputRaw.trim();
  const t = input.toLowerCase();
  const id = lang === "id";
  const L = (a: string, b: string) => (id ? a : b);

  if (!input) {
    return {
      content: greetingFor(lang),
      recommendations: [],
      intent: "sapaan",
      thinking: [L("Menyiapkan sapaan hangat…", "Preparing a warm greeting…")],
    };
  }

  // 1) Sapaan / terima kasih
  if (GREETING.test(t) && t.length < 40) {
    return {
      content: greetingFor(lang),
      recommendations: [],
      intent: "sapaan",
      thinking: [
        L("Menyiapkan sapaan hangat…", "Preparing a warm greeting…"),
        L("Siap membantu memilih menu.", "Ready to help you pick a menu."),
      ],
    };
  }
  if (THANKS.test(t) && t.length < 30) {
    return {
      content: id
        ? "Sama-sama! Kalau masih penasaran soal menu, tinggal tanya lagi ya."
        : "You're welcome! If you're still curious about the menu, just ask again.",
      recommendations: [],
      intent: "sapaan",
      thinking: [L("Menyiapkan balasan singkat…", "Preparing a short reply…")],
    };
  }

  // 2) Jelas di luar topik
  if (OFFTOPIC.test(t)) {
    return {
      content: id
        ? "Aku khusus bantu soal menu dan FAQ BrewBuddy, jadi pertanyaan itu di luar kemampuanku. Coba tanya soal rekomendasi minuman, alergen, atau jam buka, ya."
        : "I only help with BrewBuddy menus and FAQs, so that question is outside my scope. Try asking for a drink recommendation, allergens, or opening hours.",
      recommendations: [],
      intent: "luar-topik",
      thinking: [
        L("Memahami pertanyaan pelanggan…", "Understanding the customer's question…"),
        L("Memeriksa apakah pertanyaan masih seputar menu & FAQ BrewBuddy…", "Checking whether the question is about BrewBuddy menus & FAQs…"),
        L("Menyusun penolakan sopan dan mengarahkan ke topik menu/FAQ…", "Writing a polite refusal and steering back to menu/FAQ topics…"),
      ],
    };
  }

  const followUpContext = context.lastIntent === "rekomendasi";
  const isFollowUp = followUpContext && FOLLOW_UP_CUE.test(t);
  const followUpShort =
    followUpContext &&
    t.length <= 48 &&
    /^(yang|kalau|kalo|ada|gimana|bagaimana|how about|what about|do you have|bisa|minta)\b/.test(t) &&
    ATTRIBUTE_CUE.test(t);
  const hasRecCue = REC_CUES.test(t) || isFollowUp || followUpShort;
  const faqMatch = findFaq(t, faqs);

  // 3) FAQ (jika tidak ada sinyal rekomendasi yang kuat)
  if (!hasRecCue && faqMatch) {
    return {
      content: faqMatch.faq.answer[lang],
      recommendations: [],
      intent: "faq",
      thinking: [
        L("Memahami pertanyaan pelanggan…", "Understanding the customer's question…"),
        L(`Mencari FAQ yang paling relevan (${faqMatch.faq.category})…`, `Finding the most relevant FAQ (${faqMatch.faq.category})…`),
        L("Menyusun jawaban dari FAQ BrewBuddy…", "Composing the answer from the BrewBuddy FAQ…"),
      ],
    };
  }

  // 4) Rekomendasi menu dari katalog
  if (hasRecCue) {
    const thinking: string[] = [L("Memahami pertanyaan pelanggan…", "Understanding the customer's question…")];
    if (isFollowUp || followUpShort) {
      thinking.push(L("Melanjutkan percakapan sebelumnya…", "Continuing from the previous conversation…"));
    }

    const explicitBudget = parseBudget(t);
    const budget = explicitBudget ?? prefs.budgetMax ?? DEFAULT_PREFERENCES.budgetMax;
    const excluded = detectAllergens(t, prefs);
    const { rank, noCoffee } = detectCaffeine(t, prefs);
    const category = detectCategory(t);
    const tastes = new Set<TagId>();
    if (/manis|sweet/.test(t)) tastes.add("manis");
    if (/pahit|bitter|pekat|strong/.test(t)) tastes.add("pahit");
    if (/segar|fresh|ringan|light/.test(t)) tastes.add("segar");
    if (/krimi|creamy/.test(t)) tastes.add("krimi");
    if (/gurih|savoury|savory/.test(t)) tastes.add("gurih");
    const temps = new Set<"dingin" | "panas">();
    if (/\b(dingin|iced|cold|es\b)/.test(t)) temps.add("dingin");
    if (/\b(panas|hot|hangat)\b/.test(t)) temps.add("panas");
    if (prefs.taste !== "any" && !["manis", "pahit", "segar"].some((x) => t.includes(x))) tastes.add(prefs.taste);

    const wantsCheapest = /(termurah|paling murah|cheapest|cheap|lebih murah|lebih hemat)/.test(t);
    const wantsPriciest = /(termahal|paling mahal|most expensive|priciest|lebih mahal)/.test(t);
    const wantsOther = /(yang lain|lainnya|selain itu|opsi lain|pilihan lain|other|another|something else|what else|berbeda)/.test(t);

    const prevItems = (context.lastRecommendationIds ?? [])
      .map((pid) => items.find((i) => i.id === pid))
      .filter((x): x is MenuItem => Boolean(x));
    const prevAllDrinks = prevItems.length > 0 && prevItems.every((p) => p.category !== "makanan");

    // Permintaan "minuman" tidak boleh dijawab dengan makanan
    const wantsDrink =
      (/(minuman|minum|drink|beverage|kopi|latte|frapp|matcha|tea|teh|cold brew|americano|cappuccino|macchiato)/.test(t) ||
        (followUpContext && prevAllDrinks && (isFollowUp || followUpShort))) &&
      !category;

    // Ringkasan kriteria untuk langkah thinking
    const criteria: string[] = [L(`budget ${formatRupiah(budget)}`, `budget ${formatRupiah(budget)}`)];
    if (category) criteria.push(CATEGORY_LABEL[category][lang]);
    const tasteLabels = [...tastes]
      .filter((x) => ["manis", "pahit", "segar", "krimi", "gurih"].includes(x))
      .map((x) => TAG_LABEL[x][lang]);
    if (tasteLabels.length) criteria.push(tasteLabels.join(", "));
    const tempLabels = [...temps].map((x) => TAG_LABEL[x][lang]);
    if (tempLabels.length) criteria.push(tempLabels.join(", "));
    if (rank < 3) criteria.push(`${L("kafein", "caffeine")} ${CAFFEINE_LABEL[RANK_TO_LEVEL[rank]][lang]}`);
    if (noCoffee) criteria.push(L("tanpa kopi", "coffee-free"));
    if (excluded.length) criteria.push(`${L("tanpa", "without")} ${excluded.map((a) => ALLERGEN_LABEL[a][lang].toLowerCase()).join(", ")}`);

    thinking.push(
      L(`Menyaring katalog menu (${criteria.join(" · ")})…`, `Filtering the menu catalog (${criteria.join(" · ")})…`)
    );

    let pool = items.filter((item) => {
      if (item.price > budget) return false;
      if (item.allergens.some((a) => excluded.includes(a))) return false;
      if (CAFFEINE_RANK[item.caffeineLevel] > rank) return false;
      if (noCoffee && (item.category === "kopi" || item.caffeineLevel !== "bebas")) return false;
      if (category && item.category !== category) return false;
      if (wantsDrink && item.category === "makanan") return false;
      for (const temp of temps) if (!item.temperature.includes(temp)) return false;
      return true;
    });

    // Jika filter kategori/temp terlalu ketat, longgarkan suhu dulu sebelum menyerah
    if (!pool.length && temps.size && category) {
      pool = items.filter(
        (item) =>
          item.price <= budget &&
          !item.allergens.some((a) => excluded.includes(a)) &&
          CAFFEINE_RANK[item.caffeineLevel] <= rank &&
          item.category === category
      );
    }

    // Pertanyaan lanjutan "yang lain" → utamakan menu yang belum direkomendasikan sebelumnya
    if (wantsOther && context.lastRecommendationIds?.length) {
      const withoutPrev = pool.filter((item) => !context.lastRecommendationIds!.includes(item.id));
      if (withoutPrev.length) pool = withoutPrev;
    }

    if (!pool.length) {
      thinking.push(
        L("Tidak ada menu yang cocok persis — menyiapkan alternatif terdekat…", "No exact match — preparing the closest alternative…")
      );
      thinking.push(L("Menyusun jawaban…", "Composing the answer…"));
      const cheapest = [...items]
        .filter((i) => !i.allergens.some((a) => excluded.includes(a)))
        .sort((a, b) => a.price - b.price)[0];
      const extra = cheapest
        ? id
          ? ` Menu termurah yang tidak mengandung alergen pilihanmu adalah ${cheapest.name} (${formatRupiah(cheapest.price)}).`
          : ` The cheapest item without your selected allergens is ${cheapest.name} (${formatRupiah(cheapest.price)}).`
        : "";
      const content = id
        ? `Belum ada menu di katalog menu yang cocok dengan semua kriteria itu (budget ${formatRupiah(budget)}${excluded.length ? ", tanpa " + excluded.map((a) => ALLERGEN_LABEL[a].id.toLowerCase()).join("/") : ""}). Coba naikkan budget atau longgarkan filternya, ya.${extra}`
        : `Nothing in the menu catalog matches all of those criteria yet (budget ${formatRupiah(budget)}${excluded.length ? ", free from " + excluded.map((a) => ALLERGEN_LABEL[a].en.toLowerCase()).join("/") : ""}). Try raising the budget or loosening the filters.${extra}`;
      return { content, recommendations: [], intent: "rekomendasi", thinking };
    }

    pool = [...pool].sort((a, b) => {
      if (wantsCheapest) return a.price - b.price;
      if (wantsPriciest) return b.price - a.price;
      const diff = scoreItem(b, tastes, temps) - scoreItem(a, tastes, temps);
      if (diff !== 0) return diff;
      return Number(b.popular ?? false) - Number(a.popular ?? false) || a.price - b.price;
    });
    const picks = pool.slice(0, 3);

    thinking.push(
      L(
        `Menemukan ${pool.length} menu yang cocok — memilih ${picks.length} terbaik…`,
        `Found ${pool.length} matching menus — picking the best ${picks.length}…`
      )
    );
    thinking.push(L("Menyusun alasan rekomendasi & pengingat alergen…", "Composing recommendation reasons & allergen reminders…"));

    const header = wantsOther
      ? id
        ? "Ini pilihan lain dari katalog menu:"
        : "Here are other options from the menu catalog:"
      : wantsCheapest
        ? id
          ? "Ini pilihan paling hemat dari katalog menu:"
          : "Here are the most budget-friendly picks from the menu catalog:"
        : wantsPriciest
          ? id
            ? "Ini menu dengan harga tertinggi di katalog menu:"
            : "Here are the highest-priced items in the menu catalog:"
          : id
            ? pool.length === 1
              ? "Ada satu menu yang cocok dari katalog menu:"
              : `Ada ${picks.length} menu yang cocok dari katalog menu:`
            : pool.length === 1
              ? "One item in the menu catalog fits:"
              : `${picks.length} items in the menu catalog fit:`;

    const lines = picks.map((item, i) => {
      const tags = item.tags.map((tag) => TAG_LABEL[tag][lang]).join(", ");
      const caffeine = CAFFEINE_LABEL[item.caffeineLevel][lang];
      const reason = reasonFor(item, {
        tastes,
        budget,
        lowCaffeine: rank <= 1,
        noCoffee,
        lang,
      });
      return `${i + 1}. ${item.name} — ${formatRupiah(item.price)}\n   ${CATEGORY_LABEL[item.category][lang]} · ${tags} · ${id ? "kafein" : "caffeine"} ${caffeine}\n   ${id ? "Alasan" : "Why"}: ${reason}.`;
    });

    const allergenLine = excluded.length
      ? id
        ? `\n\nAku sudah menghindari menu dengan alergen: ${excluded.map((a) => ALLERGEN_LABEL[a].id.toLowerCase()).join(", ")}.`
        : `\n\nI've avoided menus containing: ${excluded.map((a) => ALLERGEN_LABEL[a].en.toLowerCase()).join(", ")}.`
      : "";
    const closing = id
      ? "\n\nHarga dan kandungan di atas dapat berubah — konfirmasi alergen ke staf gerai sebelum memesan."
      : "\n\nPrices and contents above may change — confirm allergens with store staff before ordering.";

    return {
      content: `${header}\n${lines.join("\n\n")}${allergenLine}${closing}`,
      recommendations: picks.map((p) => p.id),
      intent: "rekomendasi",
      thinking,
    };
  }

  // 5) FAQ fallback (jika ada sinyal rekomendasi tapi tak ada yang cocok → sudah ditangani di atas)
  if (faqMatch) {
    return {
      content: faqMatch.faq.answer[lang],
      recommendations: [],
      intent: "faq",
      thinking: [
        L("Memahami pertanyaan pelanggan…", "Understanding the customer's question…"),
        L(`Mencari FAQ yang paling relevan (${faqMatch.faq.category})…`, `Finding the most relevant FAQ (${faqMatch.faq.category})…`),
        L("Menyusun jawaban dari FAQ BrewBuddy…", "Composing the answer from the BrewBuddy FAQ…"),
      ],
    };
  }

  // 6) Di luar topik / tidak dikenali
  return {
    content: id
      ? "Hmm, aku belum menemukan menu atau FAQ yang cocok dengan pertanyaan itu. Aku bisa bantu rekomendasi menu sesuai selera & budget, atau menjawab FAQ soal alergen, jam buka, dan loyalitas. Coba tulis dengan kata lain, ya."
      : "Hmm, I couldn't find a matching menu or FAQ for that. I can recommend menus by taste and budget, or answer FAQs about allergens, opening hours, and rewards. Try rephrasing your question.",
    recommendations: [],
    intent: "luar-topik",
    thinking: [
      L("Memahami pertanyaan pelanggan…", "Understanding the customer's question…"),
      L("Mencocokkan dengan katalog menu & FAQ BrewBuddy…", "Matching against the BrewBuddy menu catalog & FAQ…"),
      L("Belum menemukan yang cocok — menyusun arahan untuk pelanggan…", "No match yet — writing guidance for the customer…"),
    ],
  };
}
