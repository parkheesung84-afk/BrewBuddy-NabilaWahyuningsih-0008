import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import { ensureSchema } from "@/lib/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface IncomingMessage {
  id?: unknown;
  role?: unknown;
  content?: unknown;
  intent?: unknown;
  feedback?: unknown;
  recommendations?: unknown;
}

interface IncomingBody {
  sessionId?: unknown;
  title?: unknown;
  updatedAt?: unknown;
  customer?: { id?: unknown; name?: unknown; phone?: unknown } | null;
  messages?: unknown;
}

const ALLOWED_INTENTS = new Set(["rekomendasi", "faq", "sapaan", "luar-topik", "gagal"]);

/** Simpan sesi percakapan + pesan + feedback pelanggan ke Lakebase Postgres (idempoten per sesi). */
export async function POST(request: Request) {
  let client;
  try {
    const body = (await request.json().catch(() => null)) as IncomingBody | null;
    const sessionId = typeof body?.sessionId === "string" ? body.sessionId.trim() : "";
    const title = typeof body?.title === "string" ? body.title.trim().slice(0, 200) : "Percakapan";
    const rawMessages = Array.isArray(body?.messages) ? (body!.messages as IncomingMessage[]) : null;

    if (!sessionId || sessionId.length > 120) {
      return NextResponse.json({ error: "sessionId tidak valid." }, { status: 400 });
    }
    if (!rawMessages) {
      return NextResponse.json({ error: "messages harus berupa array." }, { status: 400 });
    }
    if (rawMessages.length > 200) {
      return NextResponse.json({ error: "Terlalu banyak pesan (maks 200)." }, { status: 400 });
    }

    const messages = rawMessages
      .filter((m) => (m?.role === "user" || m?.role === "bot") && typeof m?.content === "string")
      .map((m, i) => ({
        id: typeof m.id === "string" && m.id ? m.id.slice(0, 120) : `m-${i}`,
        role: m.role as "user" | "bot",
        content: (m.content as string).slice(0, 8000),
        intent: typeof m.intent === "string" && ALLOWED_INTENTS.has(m.intent) ? m.intent : null,
        feedback: m.feedback === 1 || m.feedback === -1 ? (m.feedback as 1 | -1) : null,
        recommendations: Array.isArray(m.recommendations)
          ? (m.recommendations as unknown[]).filter((x): x is string => typeof x === "string").slice(0, 10)
          : [],
      }));

    const customerNameInput = typeof body?.customer?.name === "string" ? body.customer.name.trim() : "";
    const customerPhoneInput = typeof body?.customer?.phone === "string" ? body.customer.phone.trim() : "";
    const phoneDigits = customerPhoneInput.replace(/\D/g, "");
    const hasCustomer = customerNameInput.length >= 2 && phoneDigits.length >= 9 && phoneDigits.length <= 15;

    await ensureSchema();
    client = await getPool().connect();
    await client.query("begin");

    let customerId: string | null = null;
    if (hasCustomer) {
      const c = await client.query<{ id: string }>(
        `insert into customers (name, phone) values ($1, $2)
         on conflict (phone) do update set name = excluded.name, updated_at = now()
         returning id`,
        [customerNameInput, customerPhoneInput]
      );
      customerId = c.rows[0]?.id ?? null;
    }

    const customerName = hasCustomer ? customerNameInput : "Pengunjung";
    const customerPhone = hasCustomer ? customerPhoneInput : "—";

    await client.query(
      `insert into chat_sessions (id, customer_id, customer_name, customer_phone, title, updated_at)
       values ($1, $2, $3, $4, $5, now())
       on conflict (id) do update set
         customer_id = excluded.customer_id,
         customer_name = excluded.customer_name,
         customer_phone = excluded.customer_phone,
         title = excluded.title,
         updated_at = now()`,
      [sessionId, customerId, customerName, customerPhone, title || "Percakapan"]
    );

    await client.query("delete from chat_messages where session_id = $1", [sessionId]);

    const baseTime = Date.now();
    for (let i = 0; i < messages.length; i++) {
      const m = messages[i];
      await client.query(
        `insert into chat_messages (session_id, id, role, content, intent, feedback, recommendations, created_at)
         values ($1, $2, $3, $4, $5, $6, $7::jsonb, $8)
         on conflict (session_id, id) do update set
           content = excluded.content, intent = excluded.intent,
           feedback = excluded.feedback, recommendations = excluded.recommendations`,
        [
          sessionId,
          m.id,
          m.role,
          m.content,
          m.intent,
          m.feedback,
          JSON.stringify(m.recommendations),
          new Date(baseTime + i).toISOString(),
        ]
      );
    }

    await client.query("commit");
    return NextResponse.json({ ok: true, sessionId, messageCount: messages.length });
  } catch (error) {
    if (client) await client.query("rollback").catch(() => {});
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Gagal menyimpan log percakapan" },
      { status: 500 }
    );
  } finally {
    client?.release();
  }
}
