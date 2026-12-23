import { Pool, type QueryResultRow } from "pg";

/**
 * Koneksi Lakebase Postgres di Neon (runtime Node.js / Next.js App Router).
 * Driver: node-postgres (`pg`) dengan connection pool memakai DATABASE_URL (pooled).
 * Migrasi / DDL memakai DATABASE_URL_UNPOOLED (lihat scripts/db-setup.mjs).
 */
declare global {
  // eslint-disable-next-line no-var
  var __brewbuddyPgPool: Pool | undefined;
}

export function getPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL belum diset. Jalankan `neon deploy` atau `neon env pull`.");
  }
  if (!global.__brewbuddyPgPool) {
    global.__brewbuddyPgPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 15_000,
    });
    global.__brewbuddyPgPool.on("error", (err) => {
      console.error("[db] idle client error", err.message);
    });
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
