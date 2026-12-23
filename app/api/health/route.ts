import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Health check aplikasi + koneksi Lakebase Postgres (Neon) + jumlah data. */
export async function GET() {
  try {
    const rows = await sql<{ menu_items: number; customers: number; chat_sessions: number; chat_messages: number }>(
      `select
         (select count(*)::int from menu_items) as menu_items,
         (select count(*)::int from customers) as customers,
         (select count(*)::int from chat_sessions) as chat_sessions,
         (select count(*)::int from chat_messages) as chat_messages`
    );
    return NextResponse.json({
      status: "ok",
      service: "neon-postgres",
      branch: process.env.NEON_BRANCH ?? null,
      ...rows[0],
    });
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: error instanceof Error ? error.message : "Database error" },
      { status: 500 }
    );
  }
}
