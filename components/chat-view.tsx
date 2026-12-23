"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  CakeSlice,
  Check,
  Coffee,
  Cookie,
  Croissant,
  CupSoda,
  Heart,
  History,
  Leaf,
  Loader2,
  MessageCircle,
  Plus,
  Send,
  Settings2,
  ShieldAlert,
  Sparkles,
  Store,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { Badge, Button, Modal, Price, buttonClass, inputClass } from "@/components/ui";
import { useLang, useStore, useToast } from "@/components/providers";
import { fallbackReply, generateReply, greetingFor } from "@/lib/chat-engine";
import {
  ALLERGEN_LABEL,
  CAFFEINE_LABEL,
  CATEGORY_LABEL,
  MILK_LABEL,
  QUICK_PROMPTS,
  TAG_LABEL,
  getMenuById,
  type ChatMessage,
  type ChatSession,
  type MenuIcon,
  type MenuItem,
  type Preferences,
} from "@/lib/mock-data";
import { cn, formatDate, formatRupiah, uid } from "@/lib/utils";

const ICONS: Record<MenuIcon, LucideIcon> = {
  coffee: Coffee,
  cup: CupSoda,
  leaf: Leaf,
  croissant: Croissant,
  cake: CakeSlice,
  cookie: Cookie,
  sandwich: Croissant,
  tea: CupSoda,
};

export function ChatView() {
  const { t, lang } = useLang();
  const { toast } = useToast();
  const reduce = useReducedMotion() ?? false;
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    hydrated,
    preferences,
    sessions,
    activeId,
    setActiveId,
    saveSession,
    deleteSession,
    customer,
  } = useStore();

  const [messages, setMessages] = useState<ChatMessage[] | null>(null);
  const [input, setInput] = useState("");
  // Langkah "thinking" yang sedang berjalan (steps = seluruh langkah, current = indeks langkah aktif)
  const [thinking, setThinking] = useState<{ steps: string[]; current: number } | null>(null);
  const typing = thinking !== null;
  const [historyOpen, setHistoryOpen] = useState(false);
  const [simulateError, setSimulateError] = useState(false);

  const sessionIdRef = useRef<string | null>(null);
  const titleRef = useRef<string>("");
  const initializedRef = useRef(false);
  const autoSentRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const streamRef = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const sendRef = useRef<(text: string) => void>(() => {});

  const busy = typing || (messages?.some((m) => m.visible !== undefined) ?? false);

  /* Muat sesi aktif / sapaan awal setelah store terhidrasi */
  useEffect(() => {
    if (!hydrated || initializedRef.current) return;
    initializedRef.current = true;
    const sess = sessions.find((s) => s.id === activeId);
    if (sess) {
      sessionIdRef.current = sess.id;
      titleRef.current = sess.title;
      setMessages(sess.messages.map(({ visible: _v, ...m }) => m));
    } else {
      setMessages([{ id: "greet", role: "bot", content: greetingFor(lang), intent: "sapaan" }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  /* Perbarui sapaan bila bahasa diganti sebelum percakapan dimulai */
  useEffect(() => {
    if (sessionIdRef.current) return;
    setMessages((prev) => {
      if (prev && prev.length === 1 && prev[0].id === "greet") {
        return [{ ...prev[0], content: greetingFor(lang) }];
      }
      return prev;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  /* Bersihkan timer saat unmount */
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (streamRef.current) window.clearInterval(streamRef.current);
    };
  }, []);

  /* Auto-scroll ke pesan terbaru */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, typing, reduce, thinking]);

  /* Simpan sesi setelah jawaban selesai di-stream */
  useEffect(() => {
    if (!hydrated || !messages || !sessionIdRef.current) return;
    if (typing || messages.some((m) => m.visible !== undefined)) return;
    if (!messages.some((m) => m.role === "user")) return;
    const clean: ChatMessage[] = messages.map(({ visible: _v, ...m }) => m);
    const session: ChatSession = {
      id: sessionIdRef.current,
      title: titleRef.current || clean.find((m) => m.role === "user")?.content.slice(0, 42) || "Percakapan",
      updatedAt: new Date().toISOString(),
      messages: clean,
      // Identitas pelanggan (dari login via barcode) dicatat agar transparan di Log & Evaluasi manajer
      customerName: customer?.name,
      customerPhone: customer?.phone,
    };
    saveSession(session);
    // Sinkronkan sesi, pesan, dan feedback ke Lakebase Postgres (Neon) melalui API route (idempoten per sesi)
    void fetch("/api/chat-logs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: session.id,
        title: session.title,
        updatedAt: session.updatedAt,
        customer: customer ? { id: customer.id, name: customer.name, phone: customer.phone } : null,
        messages: clean.map((m) => ({
          id: m.id,
          role: m.role,
          content: m.content,
          intent: m.intent ?? null,
          feedback: m.feedback ?? null,
          recommendations: m.recommendations ?? [],
        })),
      }),
    }).catch(() => {
      /* offline / gagal: data tetap tersimpan lokal */
    });
    // Ingat sesi aktif agar percakapan bisa dilanjutkan saat pengguna kembali ke /chat
    if (!activeId) setActiveId(sessionIdRef.current);
  }, [messages, typing, hydrated, saveSession, activeId, setActiveId, customer]);

  const startNewChat = useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (streamRef.current) window.clearInterval(streamRef.current);
    sessionIdRef.current = null;
    titleRef.current = "";
    setThinking(null);
    setInput("");
    setActiveId(null);
    setMessages([{ id: "greet", role: "bot", content: greetingFor(lang), intent: "sapaan" }]);
    setHistoryOpen(false);
  }, [lang, setActiveId]);

  const openSession = useCallback(
    (session: ChatSession) => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (streamRef.current) window.clearInterval(streamRef.current);
      sessionIdRef.current = session.id;
      titleRef.current = session.title;
      setThinking(null);
      setMessages(session.messages);
      setActiveId(session.id);
      setHistoryOpen(false);
    },
    [setActiveId]
  );

  const removeSession = useCallback(
    (id: string) => {
      deleteSession(id);
      if (sessionIdRef.current === id) {
        startNewChat();
      }
    },
    [deleteSession, startNewChat]
  );

  const handleSend = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text) return;
      if (typing || (messages?.some((m) => m.visible !== undefined) ?? false)) return;
      if (!messages) return;

      const userMsg: ChatMessage = { id: uid("m"), role: "user", content: text };
      const withUser = [...messages, userMsg];
      setMessages(withUser);
      setInput("");

      if (!sessionIdRef.current) {
        sessionIdRef.current = uid("s");
        titleRef.current = text.length > 42 ? `${text.slice(0, 42)}…` : text;
      }

      const prefsSnapshot: Preferences = preferences;

      // Konteks dari jawaban bot sebelumnya → pertanyaan lanjutan ("yang lain?", "yang tanpa susu?") nyambung
      const prevBot = [...messages].reverse().find((m) => m.role === "bot" && m.intent && m.intent !== "sapaan");
      const prevRecBot = [...messages].reverse().find((m) => m.role === "bot" && m.recommendations?.length);
      const context = {
        lastIntent: prevBot?.intent,
        lastRecommendationIds: prevRecBot?.recommendations,
      };

      const reply = simulateError
        ? fallbackReply(prefsSnapshot, lang)
        : generateReply(text, prefsSnapshot, lang, undefined, undefined, context);

      const steps =
        reply.thinking.length > 0
          ? reply.thinking
          : [lang === "id" ? "Menyiapkan jawaban…" : "Preparing an answer…"];
      const stepDelay = reduce ? 140 : 640;

      // Tampilkan langkah thinking satu per satu sesuai alur pertanyaan
      setThinking({ steps, current: 0 });

      const deliver = () => {
        const botMsg: ChatMessage = {
          id: uid("m"),
          role: "bot",
          content: reply.content,
          recommendations: reply.recommendations,
          intent: reply.intent,
          feedback: null,
        };

        if (reduce || reply.content.length < 12) {
          setMessages((prev) => [...(prev ?? []), botMsg]);
          return;
        }

        const total = reply.content.length;
        const step = Math.max(3, Math.ceil(total / 85));
        setMessages((prev) => [...(prev ?? []), { ...botMsg, visible: 0 }]);
        let shown = 0;
        streamRef.current = window.setInterval(() => {
          shown = Math.min(total, shown + step);
          const done = shown >= total;
          setMessages((prev) =>
            (prev ?? []).map((m) =>
              m.id === botMsg.id ? { ...m, visible: done ? undefined : shown } : m
            )
          );
          if (done && streamRef.current) {
            window.clearInterval(streamRef.current);
            streamRef.current = null;
          }
        }, 26);
      };

      let index = 0;
      const advanceThinking = () => {
        index += 1;
        if (index < steps.length) {
          setThinking({ steps, current: index });
          timerRef.current = window.setTimeout(advanceThinking, stepDelay);
        } else {
          setThinking(null);
          deliver();
        }
      };
      timerRef.current = window.setTimeout(advanceThinking, stepDelay);
    },
    [typing, messages, preferences, simulateError, lang, reduce]
  );

  sendRef.current = handleSend;

  /* Kirim otomatis dari ?q= (dari chip prompt di beranda) */
  const queryParam = searchParams.get("q");
  useEffect(() => {
    if (!hydrated || !queryParam || autoSentRef.current || messages === null) return;
    autoSentRef.current = true;
    sendRef.current(queryParam);
    router.replace("/chat", { scroll: false });
  }, [hydrated, queryParam, messages, router]);

  const setFeedback = useCallback(
    (messageId: string, value: 1 | -1) => {
      setMessages((prev) =>
        (prev ?? []).map((m) => (m.id === messageId ? { ...m, feedback: m.feedback === value ? null : value } : m))
      );
      toast(t("chat.feedbackThanks"), value === 1 ? "success" : "info");
    },
    [toast, t]
  );

  const sortedSessions = useMemo(() => sessions, [sessions]);

  const historyPanel = (
    <div className="flex h-full flex-col">
      <Button variant="primary" size="md" className="w-full" onClick={startNewChat}>
        <Plus className="size-4" aria-hidden />
        {t("chat.newChat")}
      </Button>

      <div className="mt-6 flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-mocha">{t("chat.history")}</h2>
        <Badge variant="neutral">{sessions.length}</Badge>
      </div>
      <p className="mt-1.5 text-[0.6875rem] leading-relaxed text-mocha">{t("chat.historyPrivate")}</p>

      {sortedSessions.length === 0 ? (
        <p className="mt-3 rounded-2xl border border-dashed border-goldline bg-surface-2/50 p-4 text-sm leading-relaxed text-mocha">
          {t("chat.historyEmpty")}
        </p>
      ) : (
        <ul className="mt-3 max-h-64 space-y-2 overflow-y-auto pr-1 lg:max-h-none lg:flex-1">
          {sortedSessions.map((s) => {
            const active = s.id === sessionIdRef.current;
            return (
              <li key={s.id} className="group relative">
                <button
                  type="button"
                  onClick={() => openSession(s)}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "w-full rounded-2xl border px-3.5 py-3 pr-10 text-left transition-colors",
                    active
                      ? "border-brew/40 bg-brew/10 dark:border-mist/40 dark:bg-mist/10"
                      : "border-transparent bg-surface-2/50 hover:border-goldline hover:bg-surface-2"
                  )}
                >
                  <span className="line-clamp-2 text-sm font-medium leading-snug text-roast">{s.title}</span>
                  <span className="mt-1 block text-[0.6875rem] text-mocha">
                    {formatDate(s.updatedAt, lang)} · {s.messages.length} {t("chat.msgCount")}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => removeSession(s.id)}
                  aria-label={`${t("fav.deleteLabel")}: ${s.title}`}
                  className="absolute right-2 top-2.5 grid size-8 place-items-center rounded-full text-mocha opacity-70 transition-colors hover:bg-berry/10 hover:text-berry-soft group-hover:opacity-100"
                >
                  <Trash2 className="size-4" aria-hidden />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {customer && (
        <div className="mt-6 rounded-2xl border border-goldline bg-surface-2/60 p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-mocha">{t("chat.customerLabel")}</h2>
            <UserRound className="size-4 text-gold" aria-hidden />
          </div>
          <p className="mt-2 truncate text-sm font-semibold text-roast">{customer.name}</p>
          <p className="price-num text-xs text-mocha">{customer.phone}</p>
          <Link
            href="/pelanggan"
            className="mt-2 inline-flex items-center text-xs font-semibold text-brew underline-offset-4 hover:underline dark:text-mist"
          >
            {t("chat.switchIdentity")}
          </Link>
        </div>
      )}

      <div className="mt-6 rounded-2xl border border-goldline bg-surface-2/60 p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-mocha">{t("chat.activePrefs")}</h2>
          <Settings2 className="size-4 text-gold" aria-hidden />
        </div>
        <dl className="mt-3 space-y-1.5 text-sm">
          <PrefRow label={t("prefs.taste")} value={prefText(preferences, lang, t, "taste")} />
          <PrefRow label={t("prefs.caffeine")} value={prefText(preferences, lang, t, "caffeine")} />
          <PrefRow label={t("prefs.budget")} value={formatRupiah(preferences.budgetMax)} />
          <PrefRow
            label={t("prefs.allergens")}
            value={
              preferences.allergens.length
                ? preferences.allergens.map((a) => ALLERGEN_LABEL[a][lang]).join(", ")
                : t("prefs.notSet")
            }
          />
        </dl>
        <Link href="/preferensi" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brew underline-offset-4 hover:underline dark:text-mist">
          {t("chat.editPrefs")}
        </Link>
      </div>
    </div>
  );

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 lg:mb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brew dark:text-mist">
              {t("home.overline")}
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold text-roast sm:text-4xl">{t("chat.title")}</h1>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-mocha">
            <input
              type="checkbox"
              checked={simulateError}
              onChange={(e) => setSimulateError(e.target.checked)}
              className="size-4 accent-[var(--c-brew-green)]"
            />
            {lang === "id" ? "Simulasi AI gagal (fallback)" : "Simulate AI failure (fallback)"}
          </label>
        </div>

        <div className="grid gap-5 lg:grid-cols-[290px_minmax(0,1fr)]">
          {/* Sidebar desktop */}
          <aside className="card-warm sticky top-20 hidden h-[calc(100dvh-7rem)] max-h-[760px] flex-col overflow-hidden rounded-3xl p-4 lg:flex">
            {historyPanel}
          </aside>

          {/* Panel chat */}
          <section
            aria-label={t("chat.title")}
            className="card-warm relative flex h-[calc(100dvh-13.5rem)] min-h-[440px] flex-col overflow-hidden rounded-3xl lg:h-[calc(100dvh-9.5rem)] lg:max-h-[760px] lg:min-h-[560px]"
          >
            {/* Header chat */}
            <div className="flex items-center gap-3 border-b border-goldline bg-surface/80 px-4 py-3 backdrop-blur sm:px-5">
              <button
                type="button"
                onClick={() => setHistoryOpen(true)}
                aria-label={t("chat.openHistory")}
                className="grid size-10 place-items-center rounded-full border border-goldline bg-surface text-roast lg:hidden"
              >
                <History className="size-5" aria-hidden />
              </button>
              <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-forest text-gold ring-1 ring-gold/50">
                <Coffee className="size-5" aria-hidden />
                <span aria-hidden className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-surface bg-matcha" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg font-semibold leading-tight text-roast">{t("chat.botName")}</p>
                <p className="truncate text-xs text-mocha">{t("chat.online")}</p>
              </div>
            </div>

            {/* Banner disclaimer alergen */}
            <div className="flex items-start gap-2 border-b border-caramel/30 bg-caramel/10 px-4 py-2.5 text-xs leading-snug text-roast sm:px-5">
              <ShieldAlert className="mt-0.5 size-4 shrink-0 text-caramel" aria-hidden />
              <p>{t("chat.dataBanner")}</p>
            </div>

            {/* Area pesan */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto bg-cream/60 px-3 py-5 sm:px-5" aria-live="polite" aria-busy={busy}>
              {messages === null ? (
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="skeleton-shimmer size-9 rounded-full" />
                    <div className="skeleton-shimmer h-20 w-3/5 rounded-2xl" />
                  </div>
                </div>
              ) : (
                messages.map((m) => (
                  <MessageRow
                    key={m.id}
                    message={m}
                    lang={lang}
                    t={t}
                    reduce={reduce}
                    onFeedback={setFeedback}
                  />
                ))
              )}

              {thinking && <ThinkingBubble thinking={thinking} reduce={reduce} t={t} />}
            </div>

            {/* Saran prompt */}
            <div className="border-t border-goldline bg-surface/70 px-3 pt-3 sm:px-4">
              <p className="mb-2 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-mocha">
                {t("chat.suggestionsLabel")}
              </p>
              <div
                className="no-scrollbar flex gap-2 overflow-x-auto pb-2"
                role="group"
                aria-label={t("chat.suggestionsLabel")}
                tabIndex={0}
              >
                {QUICK_PROMPTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    disabled={busy || messages === null}
                    onClick={() => handleSend(p.query[lang])}
                    className="shrink-0 rounded-full border border-goldline bg-surface px-3.5 py-2 text-xs font-medium text-roast transition-colors hover:border-gold/60 hover:bg-gold/10 disabled:opacity-50"
                  >
                    {p.label[lang]}
                  </button>
                ))}
              </div>
            </div>

            {/* Komposer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex items-end gap-2 border-t border-goldline bg-surface p-3 sm:p-4"
            >
              <label htmlFor="chat-input" className="sr-only">
                {t("chat.inputLabel")}
              </label>
              <textarea
                id="chat-input"
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend(input);
                  }
                }}
                placeholder={t("chat.inputPlaceholder")}
                disabled={messages === null}
                className={cn(inputClass, "max-h-32 min-h-11 flex-1 resize-none rounded-2xl py-2.5 leading-relaxed")}
              />
              <Button type="submit" variant="primary" size="icon" disabled={!input.trim() || busy || messages === null} aria-label={t("chat.send")} className="shrink-0">
                <Send className="size-[18px]" aria-hidden />
              </Button>
            </form>
          </section>
        </div>
      </div>

      {/* Drawer riwayat mobile */}
      <AnimatePresence>
        {historyOpen && (
          <div className="fixed inset-0 z-[80] lg:hidden">
            <motion.button
              type="button"
              aria-hidden="true"
              onClick={() => setHistoryOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 cursor-default bg-[var(--c-overlay)] backdrop-blur-[2px]"
              tabIndex={-1}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t("chat.history")}
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="absolute left-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto border-r border-goldline bg-cream p-5 shadow-warm-lg"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-2xl text-roast">{t("chat.history")}</h2>
                <button
                  type="button"
                  onClick={() => setHistoryOpen(false)}
                  aria-label={t("chat.closeHistory")}
                  className="grid size-10 place-items-center rounded-full border border-goldline bg-surface text-roast"
                >
                  <X className="size-5" aria-hidden />
                </button>
              </div>
              {historyPanel}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- Sub-komponen ---------------- */

function PrefRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="shrink-0 text-mocha">{label}</dt>
      <dd className="text-right font-medium text-roast">{value}</dd>
    </div>
  );
}

function prefText(prefs: Preferences, lang: "id" | "en", t: (k: string) => string, field: "taste" | "caffeine"): string {
  if (field === "taste") {
    if (prefs.taste === "any") return t("prefs.any");
    if (prefs.taste === "manis") return t("prefs.sweet");
    if (prefs.taste === "pahit") return t("prefs.bitter");
    return t("prefs.fresh");
  }
  if (prefs.caffeine === "any") return t("prefs.any");
  return CAFFEINE_LABEL[prefs.caffeine][lang];
}

function MessageRow({
  message,
  lang,
  t,
  reduce,
  onFeedback,
}: {
  message: ChatMessage;
  lang: "id" | "en";
  t: (k: string) => string;
  reduce: boolean;
  onFeedback: (id: string, value: 1 | -1) => void;
}) {
  const { isFavorite, toggleFavorite } = useStore();
  // Popup "Tunjukkan ke kasir": simpan item yang dipilih + status buka (agar animasi keluar mulus)
  const [cashierOpen, setCashierOpen] = useState(false);
  const [cashierItem, setCashierItem] = useState<MenuItem | null>(null);

  if (message.role === "user") {
    return (
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="flex justify-end"
      >
        <div className="max-w-[88%] rounded-2xl rounded-br-md bg-brew px-4 py-2.5 text-[0.9375rem] leading-relaxed text-white shadow-warm sm:max-w-[75%]">
          <p className="whitespace-pre-line">{message.content}</p>
        </div>
      </motion.div>
    );
  }

  const streaming = message.visible !== undefined && message.visible < message.content.length;
  const shown = streaming ? message.content.slice(0, message.visible) : message.content;
  const complete = !streaming;
  const recs = complete && message.recommendations?.length
    ? message.recommendations.map((id) => getMenuById(id)).filter((x): x is MenuItem => Boolean(x))
    : [];
  const isGreeting = message.intent === "sapaan";

  return (
    <>
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex items-start gap-2.5"
    >
      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-forest text-gold ring-1 ring-gold/40" aria-hidden>
        <Coffee className="size-4" />
      </span>

      <div className="min-w-0 max-w-[90%] flex-1 sm:max-w-[85%]">
        <div className={cn("card-warm rounded-2xl rounded-tl-md px-4 py-3 text-[0.9375rem] leading-relaxed text-roast", message.intent === "gagal" && "border-caramel/50")}>
          {message.intent === "gagal" && (
            <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-caramel">
              <AlertTriangle className="size-4" aria-hidden />
              {lang === "id" ? "Mode fallback" : "Fallback mode"}
            </p>
          )}
          <p className="whitespace-pre-line">
            {shown}
            {streaming && <span aria-hidden className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-brew align-middle dark:bg-mist" />}
          </p>

          {/* Kartu rekomendasi */}
          {recs.length > 0 && (
            <div className="mt-4 space-y-2.5">
              {recs.map((item, i) => {
                const Icon = ICONS[item.icon];
                const fav = isFavorite(item.id);
                return (
                  <motion.div
                    key={item.id}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.09 }}
                    className="flex flex-col gap-3 rounded-2xl border border-goldline bg-surface-2/60 p-3 sm:flex-row sm:items-center"
                  >
                    <div
                      className="relative grid h-16 w-full shrink-0 place-items-center overflow-hidden rounded-xl sm:size-16"
                      style={{ backgroundImage: `linear-gradient(135deg, ${item.tint[0]} 0%, ${item.tint[1]} 100%)` }}
                      aria-hidden
                    >
                      {item.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      ) : (
                        <Icon className="size-7 text-[#2B2118]/80" strokeWidth={1.4} />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <p className="font-display text-base font-semibold leading-tight text-roast">{item.name}</p>
                      </div>
                      <p className="mt-0.5 text-xs text-mocha">
                        {CATEGORY_LABEL[item.category][lang]} · {item.tags.slice(0, 2).map((tag) => TAG_LABEL[tag][lang]).join(", ")} · {CAFFEINE_LABEL[item.caffeineLevel][lang]}
                      </p>
                      <p className="mt-0.5 text-xs text-mocha">
                        {item.allergens.length
                          ? `${t("menu.contains")}: ${item.allergens.map((a) => ALLERGEN_LABEL[a][lang]).join(", ")}`
                          : t("menu.noAllergen")}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <Price value={item.price} className="text-base text-roast" />
                        <button
                          type="button"
                          onClick={() => toggleFavorite(item.id, item.name)}
                          aria-pressed={fav}
                          aria-label={`${fav ? t("menu.favRemove") : t("menu.favAdd")}: ${item.name}`}
                          className="grid size-9 place-items-center rounded-full border border-goldline bg-surface text-berry transition-transform active:scale-90"
                        >
                          <motion.span animate={reduce ? undefined : { scale: fav ? [1, 1.3, 1] : 1 }} className="grid place-items-center">
                            <Heart className={cn("size-4", fav ? "fill-berry" : "fill-transparent")} aria-hidden />
                          </motion.span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setCashierItem(item);
                            setCashierOpen(true);
                          }}
                          aria-haspopup="dialog"
                          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-forest/25 px-3 text-xs font-semibold text-roast transition-colors hover:border-forest/50 hover:bg-forest/5 dark:border-gold/40 dark:hover:bg-ondark/10"
                        >
                          <Store className="size-3.5" aria-hidden />
                          {t("common.showToCashier")}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* Feedback jawaban bot */}
        {complete && !isGreeting && (
          <div className="mt-2 flex flex-wrap items-center gap-2 pl-1">
            <span className="text-xs text-mocha">{t("chat.feedbackPrompt")}</span>
            <button
              type="button"
              onClick={() => onFeedback(message.id, 1)}
              aria-pressed={message.feedback === 1}
              aria-label={t("chat.helpful")}
              className={cn(
                "inline-flex size-9 items-center justify-center rounded-full border transition-colors active:scale-95",
                message.feedback === 1
                  ? "border-matcha bg-matcha text-[#1a2418]"
                  : "border-goldline bg-surface text-mocha hover:border-matcha hover:text-roast"
              )}
            >
              <ThumbsUp className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => onFeedback(message.id, -1)}
              aria-pressed={message.feedback === -1}
              aria-label={t("chat.notHelpful")}
              className={cn(
                "inline-flex size-9 items-center justify-center rounded-full border transition-colors active:scale-95",
                message.feedback === -1
                  ? "border-berry bg-berry text-white"
                  : "border-goldline bg-surface text-mocha hover:border-berry hover:text-roast"
              )}
            >
              <ThumbsDown className="size-4" aria-hidden />
            </button>
            {complete && message.intent && message.intent !== "gagal" && (
              <span className="ml-auto text-[0.6875rem] text-mocha">{t("chat.disclaimerShort")}</span>
            )}
          </div>
        )}
      </div>
    </motion.div>

    {/* Popup kartu menu untuk ditunjukkan ke kasir */}
    <Modal
      open={cashierOpen}
      onClose={() => setCashierOpen(false)}
      title={t("common.showToCashier")}
      maxWidth="max-w-md"
      footer={
        <Button variant="primary" size="md" onClick={() => setCashierOpen(false)}>
          {t("common.close")}
        </Button>
      }
    >
      {cashierItem && (
        <div className="text-center">
          <motion.div
            key={cashierItem.id}
            initial={reduce ? false : { opacity: 0, scale: 0.85, y: 14, rotate: -1.5 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 20 }}
            className="relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gold/40 bg-surface-2 shadow-warm-lg"
            style={{ backgroundImage: `linear-gradient(135deg, ${cashierItem.tint[0]} 0%, ${cashierItem.tint[1]} 100%)` }}
          >
            {cashierItem.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={cashierItem.image} alt={cashierItem.name} className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full w-full place-items-center">
                {(() => {
                  const Icon = ICONS[cashierItem.icon];
                  return <Icon className="size-16 text-[#2B2118]/80" strokeWidth={1.25} aria-hidden />;
                })()}
              </div>
            )}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#14201C]/80 to-transparent" />
            <span className="absolute left-3 top-3">
              <Badge variant="gold">{t("common.cashierCardBadge")}</Badge>
            </span>
            <p className="absolute inset-x-4 bottom-3 text-left font-display text-2xl font-semibold leading-tight text-ondark drop-shadow-sm">
              {cashierItem.name}
            </p>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: reduce ? 0 : 0.12 }}
          >
            <div className="mt-4 flex items-center justify-center gap-2">
              <Price value={cashierItem.price} className="text-3xl text-roast" />
            </div>
            <p className="mt-1 text-xs text-mocha">
              {CATEGORY_LABEL[cashierItem.category][lang]} · {cashierItem.tags.slice(0, 3).map((tag) => TAG_LABEL[tag][lang]).join(", ")}
            </p>
            <p className="mt-1 text-xs text-mocha">
              {cashierItem.allergens.length
                ? `${t("menu.contains")}: ${cashierItem.allergens.map((a) => ALLERGEN_LABEL[a][lang]).join(", ")}`
                : t("menu.noAllergen")}
            </p>
            <p className="mt-4 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm leading-relaxed text-roast">
              {t("common.cashierToast")}
            </p>
          </motion.div>
        </div>
      )}
    </Modal>
    </>
  );
}

/** Gelembung "thinking": menampilkan langkah penalaran bot satu per satu mengikuti alur pertanyaan. */
function ThinkingBubble({
  thinking,
  reduce,
  t,
}: {
  thinking: { steps: string[]; current: number };
  reduce: boolean;
  t: (k: string) => string;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="flex items-start gap-2.5"
    >
      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-forest text-gold ring-1 ring-gold/40" aria-hidden>
        <Sparkles className="size-4" />
      </span>
      <div
        className="card-warm w-full max-w-[92%] rounded-2xl rounded-tl-md border-goldline px-4 py-3 sm:max-w-[82%]"
        role="status"
        aria-live="polite"
        aria-label={t("chat.thinkingTitle")}
      >
        <div className="flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-brew dark:text-mist">
          <span>{t("chat.thinkingTitle")}</span>
          <span className="flex items-center gap-1" aria-hidden>
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="size-1.5 rounded-full bg-gold"
                animate={reduce ? undefined : { y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.14, ease: "easeInOut" }}
              />
            ))}
          </span>
        </div>

        <ul className="mt-2.5 space-y-2">
          {thinking.steps.slice(0, thinking.current + 1).map((step, idx) => {
            const done = idx < thinking.current;
            const active = idx === thinking.current;
            return (
              <motion.li
                key={`${idx}-${step}`}
                initial={reduce ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className={cn(
                  "flex items-start gap-2 text-sm leading-snug",
                  done ? "text-mocha" : active ? "font-medium text-roast" : "text-mocha"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                    done
                      ? "bg-matcha/20 text-matcha-strong dark:text-matcha"
                      : "bg-gold/25 text-brew dark:text-gold"
                  )}
                  aria-hidden
                >
                  {done ? (
                    <Check className="size-3.5" strokeWidth={3} />
                  ) : (
                    <Loader2 className={cn("size-3.5", !reduce && "animate-spin")} />
                  )}
                </span>
                <span>{step}</span>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </motion.div>
  );
}
