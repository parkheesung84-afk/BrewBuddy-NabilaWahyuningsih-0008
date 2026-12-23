import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { ensureSchema } from "@/lib/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface MenuRow {
  id: string;
  name: string;
  category: string;
  price: number;
  caffeine_mg: number;
  caffeine_level: string;
  calories: number;
  allergens: string[];
  tags: string[];
  description_id: string;
  description_en: string;
  image: string | null;
  icon: string | null;
  popular: boolean;
  available: boolean;
}

/** Daftar menu dari Lakebase Postgres (Neon). */
export async function GET(request: Request) {
  try {
    await ensureSchema();
    const { searchParams } = new URL(request.url);
    const limitParam = Number(searchParams.get("limit") ?? "200");
    const limit = Number.isFinite(limitParam) ? Math.min(Math.max(Math.trunc(limitParam), 1), 200) : 200;
    const q = (searchParams.get("q") ?? "").trim().toLowerCase();

    const rows = q
      ? await sql<MenuRow>(
          `select id, name, category, price, caffeine_mg, caffeine_level, calories, allergens, tags,
                  description_id, description_en, image, icon, popular, available
           from menu_items
           where lower(name) like $1 or lower(description_en) like $1
           order by popular desc, name asc
           limit $2`,
          [`%${q}%`, limit]
        )
      : await sql<MenuRow>(
          `select id, name, category, price, caffeine_mg, caffeine_level, calories, allergens, tags,
                  description_id, description_en, image, icon, popular, available
           from menu_items
           order by popular desc, name asc
           limit $1`,
          [limit]
        );

    return NextResponse.json({
      count: rows.length,
      items: rows.map((row) => ({
        id: row.id,
        name: row.name,
        category: row.category,
        price: row.price,
        caffeineMg: row.caffeine_mg,
        caffeineLevel: row.caffeine_level,
        calories: row.calories,
        allergens: row.allergens,
        tags: row.tags,
        desc: { id: row.description_id, en: row.description_en },
        image: row.image,
        icon: row.icon,
        popular: row.popular,
        available: row.available,
      })),
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Gagal memuat menu" },
      { status: 500 }
    );
  }
}
