"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, CircleSlash, Clock3, FlaskConical, MessageSquareText, Play, RefreshCw, ThumbsDown, ThumbsUp, Users, XCircle } from "lucide-react";
import { Badge, Button, Skeleton } from "@/components/ui";
import { useLang, useStore, useToast } from "@/components/providers";
import { DEMO_LOGS, EVAL_CASES, EVAL_METRICS, type DemoLog } from "@/lib/mock-data";
import { cn, formatDate } from "@/lib/utils";

type LogFilter = "all" | "pos" | "neg";

const INTENT_LABEL: Record<DemoLog["intent"], { id: string; en: string }> = {
  rekomendasi: { id: "Rekomendasi", en: "Recommendation" },
  faq: { id: "FAQ", en: "FAQ" },
  sapaan: { id: "Sapaan", en: "Greeting" },
  "luar-topik": { id: "Luar topik", en: "Off-topic" },
  gagal: { id: "Fallback", en: "Fallback" },
};

export function LogEvalView() {
  const { t, lang } = useLang();
  const { toast } = useToast();
  const { sessions } = useStore();
  const [filter, setFilter] = useState<LogFilter>("all");
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasRun, setHasRun] = useState(false);
  const [lastRun, setLastRun] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [dbLogs, setDbLogs] = useState<DemoLog[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(id);
  }, []);

  // Ambil log percakapan pelanggan yang tersimpan di Lakebase Postgres (Neon)
  useEffect(() => {
    let cancelled = false;
    fetch("/api/logs")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("logs fetch failed"))))
      .then((data: { logs?: DemoLog[] }) => {
        if (!cancelled && Array.isArray(data.logs)) setDbLogs(data.logs);
      })
      .catch(() => {
        /* tetap tampilkan log lokal + contoh */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  // Log nyata dari percakapan pelanggan di perangkat ini (membawa Nama & No telepon)
  const liveLogs = useMemo<DemoLog[]>(() => {
    const out: DemoLog[] = [];
    for (const s of sessions) {
      for (let i = 0; i < s.messages.length; i++) {
        const m = s.messages[i];
        if (m.role !== "user" || !m.content.trim()) continue;
        const bot = s.messages.slice(i + 1).find((x) => x.role === "bot");
        if (!bot || !bot.intent || bot.intent === "sapaan") continue;
        out.push({
          id: `${s.id}-${m.id}`,
          time: s.updatedAt,
          customerName: s.customerName?.trim() || (lang === "id" ? "Pengunjung" : "Visitor"),
          customerPhone: s.customerPhone?.trim() || "—",
          user: { id: m.content, en: m.content },
          bot: { id: bot.content, en: bot.content },
          intent: bot.intent,
          feedback: bot.feedback ?? null,
          source: "live",
        });
      }
    }
    return out.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
  }, [sessions, lang]);

  // Gabungkan log pelanggan nyata (lokal + Neon, dedupe berdasarkan id) + contoh log
  const allLogs = useMemo<DemoLog[]>(() => {
    const liveIds = new Set(liveLogs.map((l) => l.id));
    return [...liveLogs, ...dbLogs.filter((l) => !liveIds.has(l.id)), ...DEMO_LOGS];
  }, [liveLogs, dbLogs]);

  const logs = useMemo(() => {
    if (filter === "pos") return allLogs.filter((l) => l.feedback === 1);
    if (filter === "neg") return allLogs.filter((l) => l.feedback === -1);
    return allLogs;
  }, [filter, allLogs]);

  const counts = useMemo(
    () => ({
      all: allLogs.length,
      pos: allLogs.filter((l) => l.feedback === 1).length,
      neg: allLogs.filter((l) => l.feedback === -1).length,
    }),
    [allLogs]
  );

  const summary = useMemo(() => {
    const uniqueCustomers = new Set(allLogs.map((l) => `${l.customerName}|${l.customerPhone}`));
    const pos = allLogs.filter((l) => l.feedback === 1).length;
    const neg = allLogs.filter((l) => l.feedback === -1).length;
    return {
      total: allLogs.length,
      customers: uniqueCustomers.size,
      positiveRatio: pos + neg > 0 ? Math.round((pos / (pos + neg)) * 100) : 0,
    };
  }, [allLogs]);

  const runEvaluation = () => {
    if (running) return;
    setRunning(true);
    setProgress(0);
    let p = 0;
    timerRef.current = window.setInterval(() => {
      p += 10;
      setProgress(p);
      if (p >= 100) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setRunning(false);
        setHasRun(true);
        setLastRun(new Date().toISOString());
        toast(t("admin.evalDone"), "success");
      }
    }, 140);
  };

  return (
    <div>
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brew dark:text-mist">{t("admin.shellTitle")}</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-roast sm:text-4xl">{t("admin.logTitle")}</h1>
        <p className="mt-2 text-mocha">{t("admin.logSubtitle")}</p>
      </div>

      {/* ===== Evaluasi AI ===== */}
      <section className="mt-8" aria-labelledby="eval-heading">
        <div className="card-warm overflow-hidden rounded-3xl">
          <div className="flex flex-col justify-between gap-4 border-b border-goldline p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h2 id="eval-heading" className="font-display text-2xl text-roast">{t("admin.evalTitle")}</h2>
              <p className="mt-1 max-w-xl text-sm text-mocha">{t("admin.evalSubtitle")}</p>
            </div>
            <Button variant="primary" size="md" onClick={runEvaluation} disabled={running} className="shrink-0">
              {running ? <RefreshCw className="size-4 animate-spin" aria-hidden /> : hasRun ? <RefreshCw className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
              {running ? t("admin.evalRunning") : hasRun ? t("admin.evalRun") : t("admin.evalRun")}
            </Button>
          </div>

          {running && (
            <div className="border-b border-goldline px-5 py-3 sm:px-6" role="status" aria-live="polite">
              <div className="flex items-center justify-between text-xs text-mocha">
                <span>{t("admin.evalRunning")}</span>
                <span className="price-num">{progress}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2">
                <div className="h-full rounded-full bg-brew transition-[width] duration-150 dark:bg-mist" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6 xl:grid-cols-4">
            {EVAL_METRICS.map((m) => {
              const score = hasRun ? m.afterRun : m.baseline;
              const pass = m.lowerIsBetter ? score <= m.target : score >= m.target;
              return (
                <article key={m.key} className="rounded-2xl border border-goldline bg-surface-2/50 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold leading-snug text-roast">{t(m.labelKey)}</h3>
                    <Badge variant={pass ? "success" : "danger"} className="shrink-0">
                      {pass ? t("admin.statusPass") : t("admin.statusFail")}
                    </Badge>
                  </div>
                  <p className="price-num mt-3 font-display text-4xl font-bold text-roast">
                    {score}
                    <span className="text-lg">%</span>
                  </p>
                  <div className="mt-2 flex items-center justify-between text-xs text-mocha">
                    <span>{t("admin.achievedLabel")}</span>
                    <span className="price-num">
                      {t("admin.targetLabel")}: {m.lowerIsBetter ? "≤" : "≥"} {m.target}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface" aria-hidden>
                    <div
                      className={cn("h-full rounded-full transition-[width] duration-500", pass ? "bg-matcha" : "bg-berry")}
                      style={{ width: `${Math.min(100, score)}%` }}
                    />
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-mocha">{m.note[lang]}</p>
                </article>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-goldline bg-surface-2/40 px-5 py-3 text-xs text-mocha sm:px-6">
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-3.5" aria-hidden />
              {t("admin.evalLastRun")}: {lastRun ? formatDate(lastRun, lang) : "—"}
            </span>
            <span>{t("admin.exportNote")}</span>
          </div>
        </div>

        {/* Kasus uji */}
        <div className="card-warm mt-5 overflow-hidden rounded-3xl">
          <div className="flex items-center gap-2 border-b border-goldline px-5 py-4 sm:px-6">
            <FlaskConical className="size-5 text-gold" aria-hidden />
            <h2 className="font-display text-2xl text-roast">{t("admin.casesTitle")}</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="hidden w-full min-w-[900px] border-collapse text-left text-sm md:table">
              <caption className="sr-only">{t("admin.casesTitle")}</caption>
              <thead className="bg-surface-2/70 text-xs uppercase tracking-[0.08em] text-mocha">
                <tr>
                  {[t("admin.colCaseQuestion"), t("admin.colCaseType"), t("admin.colCaseExpected"), t("admin.colCaseResult"), t("admin.colCaseScore")].map((h, i) => (
                    <th key={h} scope="col" className={cn("px-4 py-3 font-semibold", i === 4 && "text-right")}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {EVAL_CASES.map((c) => (
                  <tr key={c.id} className="border-t border-goldline align-top">
                    <td className="max-w-[220px] px-4 py-3.5 font-medium text-roast">{c.question[lang]}</td>
                    <td className="px-4 py-3.5"><Badge variant="neutral">{c.type[lang]}</Badge></td>
                    <td className="max-w-[300px] px-4 py-3.5 text-mocha">{c.expected[lang]}</td>
                    <td className="px-4 py-3.5">
                      <CaseBadge result={c.result} />
                    </td>
                    <td className="px-4 py-3.5 text-right price-num font-semibold text-roast">{c.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="space-y-3 p-4 md:hidden">
            {EVAL_CASES.map((c) => (
              <li key={c.id} className="rounded-2xl border border-goldline bg-surface-2/40 p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium text-roast">{c.question[lang]}</p>
                  <span className="price-num shrink-0 font-semibold text-roast">{c.score}</span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badge variant="neutral">{c.type[lang]}</Badge>
                  <CaseBadge result={c.result} />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-mocha">{c.expected[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== Log Percakapan ===== */}
      <section className="mt-8" aria-labelledby="log-heading">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 id="log-heading" className="font-display text-2xl text-roast">{t("admin.logSection")}</h2>
            <p className="mt-1 text-sm text-mocha">{t("admin.logSubtitle")}</p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label={t("admin.colFeedback")}>
            {(
              [
                { id: "all" as LogFilter, label: t("admin.filterAll"), count: counts.all },
                { id: "pos" as LogFilter, label: t("admin.filterPos"), count: counts.pos },
                { id: "neg" as LogFilter, label: t("admin.filterNeg"), count: counts.neg },
              ]
            ).map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    active
                      ? "border-brew bg-brew text-white dark:border-mist dark:bg-mist/20 dark:text-ondark"
                      : "border-goldline bg-surface text-roast hover:border-gold/60"
                  )}
                >
                  {f.label}
                  <span className={cn("price-num rounded-full px-1.5 py-0.5 text-[0.6875rem]", active ? "bg-white/20" : "bg-surface-2")}>{f.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Ringkasan kalkulasi log: total, pelanggan tercatat, feedback positif */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="card-warm flex items-center gap-3 rounded-2xl p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-forest text-gold">
              <MessageSquareText className="size-4" aria-hidden />
            </span>
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-mocha">{t("admin.logTotal")}</p>
              <p className="price-num text-2xl font-semibold text-roast">{summary.total}</p>
            </div>
          </div>
          <div className="card-warm flex items-center gap-3 rounded-2xl p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-forest text-gold">
              <Users className="size-4" aria-hidden />
            </span>
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-mocha">{t("admin.logCustomers")}</p>
              <p className="price-num text-2xl font-semibold text-roast">{summary.customers}</p>
            </div>
          </div>
          <div className="card-warm flex items-center gap-3 rounded-2xl p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-matcha/20 text-matcha-strong dark:text-matcha">
              <ThumbsUp className="size-4" aria-hidden />
            </span>
            <div>
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-mocha">{t("admin.logPositive")}</p>
              <p className="price-num text-2xl font-semibold text-roast">{summary.positiveRatio}%</p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="card-warm mt-5 space-y-4 rounded-3xl p-5" aria-busy="true">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex gap-4">
                <Skeleton className="h-4 w-24 shrink-0" />
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-4 w-20 shrink-0" />
              </div>
            ))}
          </div>
        ) : (
          <div className="card-warm mt-5 overflow-hidden rounded-3xl">
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[1120px] border-collapse text-left text-sm">
                <caption className="sr-only">{t("admin.logSection")}</caption>
                <thead className="bg-surface-2/70 text-xs uppercase tracking-[0.08em] text-mocha">
                  <tr>
                    {[t("admin.colTime"), t("admin.colCustomer"), t("admin.colPhone"), t("admin.colUser"), t("admin.colBot"), t("admin.colIntent"), t("admin.colFeedback")].map((h, i) => (
                      <th key={h} scope="col" className={cn("px-4 py-3 font-semibold", i === 6 && "text-right")}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log) => (
                    <tr key={log.id} className="border-t border-goldline align-top">
                      <td className="whitespace-nowrap px-4 py-3.5 text-xs text-mocha">{formatDate(log.time, lang)}</td>
                      <td className="px-4 py-3.5">
                        <p className="whitespace-nowrap font-semibold text-roast">{log.customerName}</p>
                        {log.source === "live" && (
                          <Badge variant="success" className="mt-1 text-[0.5625rem]">{t("admin.liveLog")}</Badge>
                        )}
                      </td>
                      <td className="price-num whitespace-nowrap px-4 py-3.5 text-mocha">{log.customerPhone}</td>
                      <td className="max-w-[240px] px-4 py-3.5 font-medium text-roast">{log.user[lang]}</td>
                      <td className="max-w-[320px] px-4 py-3.5 text-mocha">{log.bot[lang]}</td>
                      <td className="px-4 py-3.5"><Badge variant={log.intent === "luar-topik" ? "warning" : log.intent === "faq" ? "brew" : "neutral"}>{INTENT_LABEL[log.intent][lang]}</Badge></td>
                      <td className="px-4 py-3.5">
                        <div className="flex justify-end">
                          <FeedbackBadge value={log.feedback} labelUp={t("admin.positive")} labelDown={t("admin.negative")} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="divide-y divide-[var(--c-gold-line)] md:hidden">
              {logs.map((log) => (
                <li key={log.id} className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-mocha">{formatDate(log.time, lang)}</span>
                    <FeedbackBadge value={log.feedback} labelUp={t("admin.positive")} labelDown={t("admin.negative")} />
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-xs font-semibold text-roast">{log.customerName}</span>
                    <span className="price-num text-xs text-mocha">· {log.customerPhone}</span>
                    {log.source === "live" && <Badge variant="success" className="text-[0.5625rem]">{t("admin.liveLog")}</Badge>}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-roast">{log.user[lang]}</p>
                  <p className="mt-1 text-sm leading-relaxed text-mocha">{log.bot[lang]}</p>
                  <div className="mt-2">
                    <Badge variant={log.intent === "luar-topik" ? "warning" : log.intent === "faq" ? "brew" : "neutral"}>{INTENT_LABEL[log.intent][lang]}</Badge>
                  </div>
                </li>
              ))}
            </ul>

            {logs.length === 0 && <p className="px-6 py-10 text-center text-sm text-mocha">{t("admin.noResults")}</p>}
          </div>
        )}
      </section>
    </div>
  );
}

function CaseBadge({ result }: { result: "pass" | "partial" | "fail" }) {
  const { t } = useLang();
  if (result === "pass") {
    return (
      <Badge variant="success">
        <CheckCircle2 className="size-3.5" aria-hidden />
        {t("admin.pass")}
      </Badge>
    );
  }
  if (result === "partial") {
    return (
      <Badge variant="warning">
        <CircleSlash className="size-3.5" aria-hidden />
        {t("admin.partial")}
      </Badge>
    );
  }
  return (
    <Badge variant="danger">
      <XCircle className="size-3.5" aria-hidden />
      {t("admin.fail")}
    </Badge>
  );
}

function FeedbackBadge({ value, labelUp, labelDown }: { value: 1 | -1 | null; labelUp: string; labelDown: string }) {
  if (value === 1) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-matcha/20 px-2.5 py-1 text-xs font-semibold text-roast">
        <ThumbsUp className="size-3.5 text-matcha-strong dark:text-matcha" aria-hidden />
        {labelUp}
      </span>
    );
  }
  if (value === -1) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-berry/15 px-2.5 py-1 text-xs font-semibold text-berry-soft">
        <ThumbsDown className="size-3.5" aria-hidden />
        {labelDown}
      </span>
    );
  }
  return <span className="text-xs text-mocha">—</span>;
}
