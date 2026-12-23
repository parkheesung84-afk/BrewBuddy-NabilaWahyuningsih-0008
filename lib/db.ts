import { Pool, type QueryResultRow } from "pg";
import { attachDatabasePool } from "@vercel/functions";

/**
 * Koneksi Lakebase Postgres di Neon.
 * - Runtime: Next.js App Router di Node.js (lokal `next start`) dan Vercel Functions.
 * - Driver: node-postgres (`pg`) dengan connection pool.
 * - Di Vercel, pool didaftarkan ke `attachDatabasePool` agar koneksi idle ditutup rapi.
 *
 * Nama env yang didukung (urut prioritas):
 *   DATABASE_URL (Neon pooled) → POSTGRES_URL → NEON_DATABASE_URL → DATABASE_URL_UNPOOLED
 */
declare global {
  // eslint-disable-next-line no-var
  var __brewbuddyPgPool: Pool | undefined;
}

export type DatabaseEnvSource =
  | "DATABASE_URL"
  | "POSTGRES_URL"
  | "NEON_DATABASE_URL"
  | "DATABASE_URL_UNPOOLED"
  | null;

export function resolveDatabaseUrl(): { url: string | null; source: DatabaseEnvSource } {
  const candidates: Array<[Exclude<DatabaseEnvSource, null>, string | undefined]> = [
    ["DATABASE_URL", process.env.DATABASE_URL],
    ["POSTGRES_URL", process.env.POSTGRES_URL],
    ["NEON_DATABASE_URL", process.env.NEON_DATABASE_URL],
    ["DATABASE_URL_UNPOOLED", process.env.DATABASE_URL_UNPOOLED],
  ];
  for (const [source, value] of candidates) {
    if (value && value.trim()) return { url: value.trim(), source };
  }
  return { url: null, source: null };
}

export function getPool(): Pool {
  const { url } = resolveDatabaseUrl();
  if (!url) {
    throw new Error(
      "Konfigurasi database belum lengkap: tambahkan environment variable DATABASE_URL (koneksi pooled Neon) di Vercel untuk environment Production & Preview, lalu redeploy."
    );
  }
  if (!global.__brewbuddyPgPool) {
    // Neon selalu mewajibkan TLS. Aktifkan SSL eksplisit agar koneksi tetap aman
    // walau parameter `sslmode` pada connection string hilang/terpotong.
    const requiresSsl = /neon\.tech|sslmode=/i.test(url) || Boolean(process.env.VERCEL);
    const pool = new Pool({
      connectionString: url,
      ssl: requiresSsl ? { rejectUnauthorized: true } : undefined,
      max: process.env.VERCEL ? 3 : 5,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 15_000,
    });
    pool.on("error", (err) => {
      console.error("[db] idle client error", err.message);
    });
    if (process.env.VERCEL) {
      try {
        attachDatabasePool(pool);
      } catch (err) {
        console.error("[db] attachDatabasePool gagal:", err instanceof Error ? err.message : err);
      }
    }
    global.__brewbuddyPgPool = pool;
  }
  return global.__brewbuddyPgPool;
}

export async function sql<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params: unknown[] = []
): Promise<T[]> {
  const result = await getPool().query<T>(text, params);
  return result.rows;
}
