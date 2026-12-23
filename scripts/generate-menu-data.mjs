/**
 * Generator data menu BrewBuddy dari katalog publik starbucks.co.id.
 *
 * Sumber: https://www.starbucks.co.id/collections/{espresso-beverages,brewed-coffee,
 *         blended-beverages,others,food}/products.json (diambil 22 Des 2026).
 * Yang dipertahankan dari sumber: nama menu, deskripsi resmi (EN), URL foto produk.
 * Nilai harga, kafein, kalori, alergen, tag rasa, dan kategori internal adalah DUMMY
 * (estimasi untuk demo) karena situs sumber tidak mencantumkan angka tersebut.
 *
 * Jalankan: node scripts/generate-menu-data.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const src = JSON.parse(
  fs
    .readFileSync(path.join(ROOT, "scripts", "starbucks-menu-source.json"), "utf8")
    .replace(/^\uFEFF/, "")
);

const COLLECTIONS = [
  { key: "espresso-beverages", category: "kopi" },
  { key: "brewed-coffee", category: "kopi" },
  { key: "blended-beverages", category: "frappuccino" },
  { key: "others", category: "non-kopi" },
  { key: "food", category: "makanan" },
];

const POPULAR = [
  "caramel-macchiato",
  "java-chip-frappuccino",
  "vanilla-sweet-cream-cold-brew",
  "green-tea-latte",
  "caramel-frappuccino",
  "butter-croissant",
];

function decodeEntities(s = "") {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function priceFor(name, collection) {
  const key = `${collection}::${name}`;
  const fixed = {
    "espresso-beverages::Ristretto Bianco": 44000,
    "espresso-beverages::Iced Espresso & Matcha Fusion": 50000,
    "espresso-beverages::Flat White": 45000,
    "espresso-beverages::Espresso Macchiato": 38000,
    "espresso-beverages::Espresso Con Panna": 38000,
    "espresso-beverages::Double Shot Iced Shaken Espresso": 45000,
    "espresso-beverages::Cold Foam": 35000,
    "espresso-beverages::Caramel Macchiato": 50000,
    "espresso-beverages::Cappuccino": 42000,
    "espresso-beverages::Caffè Mocha": 48000,
    "espresso-beverages::Caffè Latte": 42000,
    "espresso-beverages::Caffè Americano": 34000,
    "espresso-beverages::Asian Dolce Latte": 48000,
    "brewed-coffee::Vanilla Sweet Cream Cold Brew": 45000,
    "brewed-coffee::Misto": 34000,
    "brewed-coffee::Freshly Brewed Coffee": 30000,
    "brewed-coffee::Cold Brew": 40000,
    "others::Green Tea Latte": 45000,
    "others::Earl Grey Tea Latte": 44000,
    "others::Chai Tea Latte": 44000,
    "others::Black Tea Latte": 42000,
    "others::Iced Shaken Lemonade Tea": 34000,
    "others::Signature Chocolate": 42000,
  };
  if (fixed[key]) return fixed[key];
  const n = name.toLowerCase();
  if (collection === "blended-beverages") {
    if (n.includes("vanilla cream")) return 46000;
    if (/java chip|jelly|double chocolate|dark mocha/.test(n)) return 52000;
    return 48000;
  }
  if (collection === "others") return 36000; // TEAVANA hot tea
  if (collection === "food") {
    if (n.includes("fresh juice")) return 28000;
    if (/cookie|madeleine|financier|canele|canelé|bagel bites|7 seeds|stroopwafel|doughnut|bombolone/.test(n)) return 24000;
    if (/muffin|scone|scones|danish|croissant|brownie|brownies|éclair|eclair|tart|puff/.test(n)) return 32000;
    if (/swiss roll|red velvet roll|banana cake|keju cake|pandan gula aren cake|velvet cake|cheesecake|dark chocolate cake|medley cake|marble cake/.test(n)) return 42000;
    if (/sandwich|panini|baguette|ciabatta|focaccia|toastie|decker|filone|bun|quiche|bread|cheese bagels/.test(n)) return 45000;
    return 34000;
  }
  return 38000;
}

function caffeineFor(name, collection) {
  const n = name.toLowerCase();
  if (collection === "food") return 0;
  if (collection === "blended-beverages") {
    // Frappuccino berbasis kopi (bukan seri "Cream" / teh buah)
    if (n.includes("raspberry currant")) return 25;
    if (n.includes("mango passion")) return 0;
    if (n.includes("green tea cream")) return 25;
    if (n.includes("cream frappuccino")) return 0;
    if (n.includes("espresso frappuccino")) return 95;
    if (/coffee|mocha|java chip|hazelnut|caramel|dolce/.test(n)) return 65;
    return 0;
  }
  if (collection === "others") {
    if (n.includes("lemonade")) return 15;
    if (n.includes("green tea")) return 35;
    if (n.includes("chocolate")) return 10;
    if (n.includes("earl grey") || n.includes("chai") || n.includes("black tea")) return 40;
    if (n.startsWith("teavana")) return 35;
    return 0;
  }
  const map = {
    "caffè americano": 150,
    "double shot iced shaken espresso": 170,
    "flat white": 130,
    "cold brew": 160,
    "vanilla sweet cream cold brew": 150,
    "freshly brewed coffee": 140,
    "misto": 95,
    "cold foam": 60,
    "iced espresso & matcha fusion": 90,
    "caffè mocha": 85,
    "caramel macchiato": 80,
    "ristretto bianco": 80,
    "asian dolce latte": 80,
    "cappuccino": 75,
    "caffè latte": 75,
    "espresso macchiato": 75,
    "espresso con panna": 75,
  };
  return map[n] ?? 75;
}

function levelFromMg(mg) {
  if (mg <= 0) return "bebas";
  if (mg <= 50) return "rendah";
  if (mg <= 100) return "sedang";
  return "tinggi";
}

function caloriesFor(name, collection) {
  const n = name.toLowerCase();
  if (collection === "food") {
    if (n.includes("fresh juice")) return 120;
    if (/cookie/.test(n)) return 180;
    if (/madeleine|financier|canele|canelé/.test(n)) return 160;
    if (/croissant|danish|muffin|scone|scones|brownie|brownies|éclair|eclair|tart|puff|doughnut|bombolone|stroopwafel/.test(n)) return 300;
    if (/sandwich|panini|baguette|ciabatta|focaccia|toastie|decker|filone|bun|quiche|bread|bagels/.test(n)) return 400;
    return 360;
  }
  if (collection === "blended-beverages") {
    if (/java chip|double chocolate|caramel java chip/.test(n)) return 380;
    if (/vanilla cream|green tea cream|caramel cream/.test(n)) return 330;
    return 290;
  }
  if (collection === "others") {
    if (n.startsWith("teavana")) return 5;
    if (n.includes("lemonade")) return 120;
    if (n.includes("chocolate")) return 280;
    return 200;
  }
  if (collection === "brewed-coffee") {
    if (n.includes("vanilla sweet cream")) return 90;
    if (n.includes("cold brew")) return 15;
    if (n.includes("misto")) return 80;
    return 10;
  }
  if (n.includes("americano") || n.includes("double shot")) return 15;
  if (n.includes("macchiato") && !n.includes("caramel")) return 30;
  if (n.includes("con panna")) return 80;
  if (n.includes("mocha") || n.includes("dolce")) return 250;
  if (/caramel macchiato|latte|cappuccino|flat white|bianco|fusion/.test(n)) return 190;
  if (n.includes("cold foam")) return 100;
  return 150;
}

function allergensFor(name, collection) {
  const n = name.toLowerCase();
  if (collection === "food") {
    if (n.includes("fresh juice")) return [];
    const a = new Set(["gluten", "susu", "telur"]);
    if (n.includes("gluten free")) a.delete("gluten");
    if (/almond|peanut|nutella|pistachio|praline|walnut|7 seeds/.test(n)) a.add("kacang");
    if (/chocolate|oreo|nutella|stroopwafel/.test(n)) a.add("kedelai");
    return [...a];
  }
  if (collection === "blended-beverages") {
    if (/raspberry currant|mango passion/.test(n)) return [];
    const a = ["susu"];
    if (/java chip|double chocolate/.test(n)) a.push("kedelai");
    return a;
  }
  if (collection === "others") {
    if (n.startsWith("teavana") || n.includes("lemonade")) return [];
    const a = ["susu"];
    if (n.includes("chocolate")) a.push("kedelai");
    return a;
  }
  if (/caffè americano|cold brew|freshly brewed coffee|double shot iced shaken espresso/.test(n)) return [];
  return ["susu"];
}

function tagsFor(name, collection) {
  const n = name.toLowerCase();
  const set = new Set();

  if (collection === "food") {
    if (n.includes("fresh juice")) return { tags: ["dingin", "segar"], temp: ["dingin"] };
    const sweet = /cake|brownie|brownies|muffin|cookie|cookies|scone|scones|danish|roll|tart|crumble|eclair|éclair|madeleine|financier|canele|canelé|bombolone|doughnut|stroopwafel|banana|velvet|keju|pandan|oreo|cheesecake|nutella|avocado|srikaya|praline|caramel|berry|chocolate|almond/.test(n);
    const savoury = /sandwich|panini|quiche|tuna|beef|chicken|cheese|toastie|bagel|bread|ciabatta|focaccia|baguette|bun|filone|puff|decker|mie|sausage|smoked|mediterranean|spicy/.test(n) || (/croissant/.test(n) && !/chocolate|almond/.test(n));
    set.add("panggang");
    if (sweet) set.add("manis");
    if (savoury) set.add("gurih");
    return { tags: [...set], temp: ["panas"] };
  }

  if (collection === "blended-beverages") {
    set.add("dingin");
    set.add("krimi");
    if (!/espresso frappuccino|coffee frappuccino/.test(n)) set.add("manis");
    if (/coffee|espresso|mocha|java chip|dark/.test(n)) set.add("pahit");
    if (/raspberry|mango/.test(n)) set.add("segar");
    return { tags: [...set], temp: ["dingin"] };
  }

  if (collection === "others") {
    if (n.startsWith("teavana")) {
      set.add("segar");
      set.add("panas");
      if (/english breakfast|earl grey|chai/.test(n)) set.add("pahit");
      return { tags: [...set], temp: ["panas"] };
    }
    if (n.includes("lemonade")) {
      return { tags: ["dingin", "segar", "manis"], temp: ["dingin"] };
    }
    if (n.includes("chocolate")) {
      return { tags: ["manis", "krimi", "panas"], temp: ["panas"] };
    }
    // tea latte
    set.add("manis");
    set.add("krimi");
    set.add("panas");
    if (/earl grey|black tea|chai/.test(n)) set.add("pahit");
    return { tags: [...set], temp: ["panas"] };
  }

  // espresso & brewed coffee
  const iced = /iced|cold brew|cold foam/.test(n);
  const temp = iced ? ["dingin"] : ["panas"];
  set.add(iced ? "dingin" : "panas");
  const sweet = /caramel|mocha|vanilla|dolce|bianco|cream|chocolate|matcha|green tea|hazelnut|jelly|java chip/.test(n);
  const bitter = /americano|espresso|ristretto|cold brew|freshly brewed|misto|flat white|dark mocha|coffee/.test(n);
  const creamy = /latte|macchiato|cappuccino|mocha|misto|flat white|bianco|cream|con panna|dolce|chocolate|cold foam/.test(n);
  if (sweet) set.add("manis");
  if (bitter) set.add("pahit");
  if (creamy) set.add("krimi");
  if (!sweet && !bitter) set.add("pahit");
  return { tags: [...set], temp };
}

function lookFor(name, category, collection) {
  const n = name.toLowerCase();
  if (category === "frappuccino") {
    if (/chocolate|mocha|java|coffee|espresso|dark/.test(n)) return { icon: "cup", tint: ["#e6d6c8", "#a6836c"] };
    if (/raspberry|mango/.test(n)) return { icon: "cup", tint: ["#f3ddd8", "#e08f8f"] };
    return { icon: "cup", tint: ["#f2e0c8", "#d79a56"] };
  }
  if (category === "non-kopi") {
    const icon = /tea|chai|earl|mint|citrus|chamomile|lemonade/.test(n) ? "tea" : "cup";
    const tint = /green|matcha/.test(n)
      ? ["#e2ead9", "#8fb37a"]
      : /chocolate/.test(n)
        ? ["#ead9cd", "#b58d7f"]
        : ["#e3e9dc", "#a9c2a0"];
    return { icon, tint };
  }
  if (category === "makanan") {
    const icon = /croissant/.test(n)
      ? "croissant"
      : /cookie|scone|madeleine|financier|canele|canelé|stroopwafel/.test(n)
        ? "cookie"
        : /sandwich|panini|baguette|ciabatta|focaccia|toastie|decker|bagel|bun|filone|quiche|bread|puff/.test(n)
          ? "sandwich"
          : "cake";
    const tint = /chocolate|mocha|brownie|oreo/.test(n)
      ? ["#e6d6c8", "#a6836c"]
      : /matcha|green tea|pandan/.test(n)
        ? ["#e2ead9", "#8fb37a"]
        : ["#f3e3c4", "#dbad66"];
    return { icon, tint };
  }
  // kopi
  if (/cold brew|cold foam/.test(n)) return { icon: "cup", tint: ["#e3e9dc", "#a9c2a0"] };
  if (/caramel|vanilla|dolce|bianco/.test(n)) return { icon: "coffee", tint: ["#f2e0c8", "#d79a56"] };
  return { icon: "coffee", tint: ["#e6d7c3", "#b99572"] };
}

/* ---------- Bangun daftar item ---------- */
const built = [];
const seenTitles = new Set();
const manifest = [];

for (const { key, category } of COLLECTIONS) {
  const list = src[key] || [];
  for (const p of list) {
    const titleKey = p.title.trim().toLowerCase();
    if (seenTitles.has(titleKey)) continue;
    seenTitles.add(titleKey);

    const id = p.handle;
    const imagePath = p.image ? `/menu/${id}.jpg` : undefined;
    if (p.image) manifest.push({ id, title: p.title, url: p.image, file: `public/menu/${id}.jpg` });

    const body = decodeEntities(p.body || "");
    const desc = body
      ? { id: body, en: body }
      : {
          id: "Deskripsi resmi belum tersedia di katalog sumber.",
          en: "Official description is not available in the source catalog.",
        };

    const mg = caffeineFor(p.title, key);
    const { tags, temp } = tagsFor(p.title, key);
    const { icon, tint } = lookFor(p.title, category, key);
    const popular = POPULAR.includes(id);

    built.push({
      id,
      name: p.title,
      category,
      price: priceFor(p.title, key),
      caffeineMg: mg,
      caffeineLevel: levelFromMg(mg),
      calories: caloriesFor(p.title, key),
      allergens: allergensFor(p.title, key),
      tags,
      desc,
      icon,
      tint,
      image: imagePath,
      popular,
      temperature: temp,
      available: true,
    });
  }
}

/* Urutan: 6 menu populer dulu (untuk section "Lagi banyak dicari"), lalu sisanya */
const popularItems = POPULAR.map((id) => built.find((x) => x.id === id)).filter(Boolean);
const popularIds = new Set(popularItems.map((x) => x.id));
const ordered = [...popularItems, ...built.filter((x) => !popularIds.has(x.id))];

/* ---------- Tulis lib/menu-items.ts ---------- */
const header = `/* ============================================================
   DATA MENU — dihasilkan otomatis oleh scripts/generate-menu-data.mjs
   Sumber nama, deskripsi, dan foto: katalog publik starbucks.co.id
   (diakses 22 Des 2026). Foto disimpan lokal di public/menu/.
   Harga, kafein, kalori, alergen, tag rasa, dan kategori internal
   adalah DATA DUMMY (estimasi demo) — bukan data resmi Starbucks.
   ============================================================ */
import type { MenuItem } from "./mock-data";

export const MENU_ITEMS: MenuItem[] = `;

const out = header + JSON.stringify(ordered, null, 2) + ";\n";
fs.mkdirSync(path.join(ROOT, "lib"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "lib", "menu-items.ts"), out, "utf8");
fs.writeFileSync(
  path.join(ROOT, "scripts", "menu-image-manifest.json"),
  JSON.stringify(manifest, null, 2),
  "utf8"
);

const counts = ordered.reduce((acc, x) => {
  acc[x.category] = (acc[x.category] || 0) + 1;
  return acc;
}, {});
console.log(`Generated ${ordered.length} menu items:`, counts);
console.log(`Images to download: ${manifest.length}`);
