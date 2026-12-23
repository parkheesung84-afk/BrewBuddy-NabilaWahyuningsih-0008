import { getPool } from "@/lib/db";

/**
 * Skema inti dibuat otomatis saat pertama kali API dipakai (idempoten),
 * sehingga deployment Vercel tetap bisa menyimpan data walau `npm run db:setup`
 * belum pernah dijalankan pada database produksi.
 */
export const SCHEMA_SQL = `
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

declare global {
  // eslint-disable-next-line no-var
  var __brewbuddySchemaPromise: Promise<void> | undefined;
}

/** Pastikan tabel ada. Dipanggil sekali per instance server (di-cache di globalThis). */
export async function ensureSchema(): Promise<void> {
  if (!global.__brewbuddySchemaPromise) {
    global.__brewbuddySchemaPromise = (async () => {
      const pool = getPool();
      const client = await pool.connect();
      try {
        await client.query(SCHEMA_SQL);
      } finally {
        client.release();
      }
    })().catch((err) => {
      // Jangan cache kegagalan agar percobaan berikutnya bisa pulih
      global.__brewbuddySchemaPromise = undefined;
      throw err;
    });
  }
  return global.__brewbuddySchemaPromise;
}
