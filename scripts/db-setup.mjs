/**
 * Menyiapkan skema & seed Lakebase Postgres (Neon) untuk BrewBuddy.
 * - Koneksi DDL memakai DATABASE_URL_UNPOOLED (direct), fallback DATABASE_URL.
 * - Tabel: menu_items, customers, chat_sessions, chat_messages.
 * - Seed menu_items diambil dari lib/menu-items.ts (112 menu).
 *
 * Jalankan: npm run db:setup   (atau: node scripts/db-setup.mjs)
 */
import fs from "node:fs";
import path from "node:path";
import pg from "pg";

const { Pool } = pg;
const ROOT = process.cwd();

function loadEnv(file) {
  const p = path.join(ROOT, file);
  if (!fs.existsSync(p)) return {};
  const out = {};
  for (const raw of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const idx = line.indexOf("=");
    if (idx < 1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    out[key] = value;
  }
  return out;
}

const fileEnv = { ...loadEnv(".env"), ...loadEnv(".env.local") };
const connectionString = process.env.DATABASE_URL_UNPOOLED || fileEnv.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || fileEnv.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL / DATABASE_URL_UNPOOLED tidak ditemukan di environment atau .env.local");
  process.exit(1);
}

const DDL = `
create extension if not exists pgcrypto;

create table if not exists menu_items (
  id text primary key,
  name text not null,
  category text not null,
  price integer not null,
  caffeine_mg integer not null default 0,
  caffeine_level text not null,
  calories integer not null default 0,
  allergens jsonb not null default '[]'::jsonb,
  tags jsonb not null default '[]'::jsonb,
  description_id text not null,
  description_en text not null,
  image text,
  icon text,
  popular boolean not null default false,
  available boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists chat_sessions (
  id text primary key,
  customer_id uuid references customers(id) on delete set null,
  customer_name text not null default 'Pengunjung',
  customer_phone text not null default '-',
  title text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists chat_messages (
  session_id text not null references chat_sessions(id) on delete cascade,
  id text not null,
  role text not null check (role in ('user', 'bot')),
  content text not null,
  intent text,
  feedback smallint check (feedback in (1, -1)),
  recommendations jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  primary key (session_id, id)
);

create index if not exists chat_messages_session_idx on chat_messages (session_id);
create index if not exists chat_sessions_updated_idx on chat_sessions (updated_at desc);
`;

function readMenuItems() {
  const text = fs.readFileSync(path.join(ROOT, "lib", "menu-items.ts"), "utf8");
  const start = text.indexOf("= [");
  const end = text.lastIndexOf("]");
  if (start < 0 || end < 0) throw new Error("Format lib/menu-items.ts tidak dikenali");
  return JSON.parse(text.slice(start + 2, end + 1));
}

const pool = new Pool({
  connectionString,
  max: 3,
  connectionTimeoutMillis: 20_000,
  idleTimeoutMillis: 5_000,
});

try {
  const client = await pool.connect();
  try {
    await client.query(DDL);
    const items = readMenuItems();

    await client.query("begin");
    for (const item of items) {
      await client.query(
        `insert into menu_items
          (id, name, category, price, caffeine_mg, caffeine_level, calories, allergens, tags,
           description_id, description_en, image, icon, popular, available, updated_at)
         values ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9::jsonb,$10,$11,$12,$13,$14,$15, now())
         on conflict (id) do update set
           name = excluded.name, category = excluded.category, price = excluded.price,
           caffeine_mg = excluded.caffeine_mg, caffeine_level = excluded.caffeine_level,
           calories = excluded.calories, allergens = excluded.allergens, tags = excluded.tags,
           description_id = excluded.description_id, description_en = excluded.description_en,
           image = excluded.image, icon = excluded.icon, popular = excluded.popular,
           available = excluded.available, updated_at = now()`,
        [
          item.id,
          item.name,
          item.category,
          item.price,
          item.caffeineMg,
          item.caffeineLevel,
          item.calories,
          JSON.stringify(item.allergens ?? []),
          JSON.stringify(item.tags ?? []),
          item.desc?.id ?? "",
          item.desc?.en ?? "",
          item.image ?? null,
          item.icon ?? null,
          Boolean(item.popular),
          item.available !== false,
        ]
      );
    }
    await client.query("commit");

    const counts = await client.query(
      `select
         (select count(*)::int from menu_items) as menu_items,
         (select count(*)::int from customers) as customers,
         (select count(*)::int from chat_sessions) as chat_sessions,
         (select count(*)::int from chat_messages) as chat_messages`
    );
    console.log("Neon database siap:", counts.rows[0]);
  } catch (err) {
    await client.query("rollback").catch(() => {});
    throw err;
  } finally {
    client.release();
  }
} catch (err) {
  console.error("DB setup gagal:", err?.message || err);
  process.exitCode = 1;
} finally {
  await pool.end();
}
