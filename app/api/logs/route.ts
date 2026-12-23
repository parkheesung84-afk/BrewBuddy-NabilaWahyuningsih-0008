import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { ensureSchema } from "@/lib/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface Row {
  session_id: string;
  title: string;
  customer_name: string;
  customer_phone: string;
  session_updated_at: string;
  message_id: string;
  role: "user" | "bot";
  content: string;
  intent: string | null;
  feedback: number | null;
  recommendations: string[];
}

/** Log percakapan pelanggan dari Lakebase Postgres untuk halaman Log & Evaluasi admin. */
export async function GET() {
  try {
    await ensureSchema();
    const rows = await sql<Row>(
      `select s.id as session_id, s.title, s.customer_name, s.customer_phone,
              s.updated_at as session_updated_at,
              m.id as message_id, m.role, m.content, m.intent, m.feedback, m.recommendations
       from chat_sessions s
       join chat_messages m on m.session_id = s.id
       order by m.created_at asc, m.id asc`
    );

    const grouped = new Map<string, Row[]>();
    for (const row of rows) {
      const list = grouped.get(row.session_id) ?? [];
      list.push(row);
      grouped.set(row.session_id, list);
    }

    const logs: Array<Record<string, unknown>> = [];
    for (const [sessionId, msgs] of grouped) {
      const meta = msgs[0];
      for (let i = 0; i < msgs.length; i++) {
        const m = msgs[i];
        if (m.role !== "user" || !m.content.trim()) continue;
        const bot = msgs.slice(i + 1).find((x) => x.role === "bot");
        if (!bot || !bot.intent || bot.intent === "sapaan") continue;
        logs.push({
          id: `${sessionId}-${m.message_id}`,
          time: meta.session_updated_at,
          customerName: meta.customer_name || "Pengunjung",
          customerPhone: meta.customer_phone || "—",
          user: { id: m.content, en: m.content },
          bot: { id: bot.content, en: bot.content },
          intent: bot.intent,
          feedback: bot.feedback === 1 || bot.feedback === -1 ? bot.feedback : null,
          source: "live",
        });
      }
    }
    logs.sort((a, b) => new Date(b.time as string).getTime() - new Date(a.time as string).getTime());

    return NextResponse.json({ count: logs.length, logs });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Gagal memuat log" },
      { status: 500 }
    );
  }
}
