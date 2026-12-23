import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { ensureSchema } from "@/lib/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Simpan / perbarui identitas pelanggan (Nama + No telepon) di Lakebase Postgres. */
export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as { name?: unknown; phone?: unknown } | null;
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const digits = phone.replace(/\D/g, "");

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json({ error: "Nama minimal 2 karakter." }, { status: 400 });
    }
    if (digits.length < 9 || digits.length > 15) {
      return NextResponse.json({ error: "Nomor telepon tidak valid (9–15 angka)." }, { status: 400 });
    }

    const rows = await sql<{ id: string; name: string; phone: string }>(
      `insert into customers (name, phone)
       values ($1, $2)
       on conflict (phone) do update
         set name = excluded.name, updated_at = now()
       returning id, name, phone`,
      [name, phone]
    );

    return NextResponse.json({ customer: rows[0] }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Gagal menyimpan pelanggan" },
      { status: 500 }
    );
  }
}
