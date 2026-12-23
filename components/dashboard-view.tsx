"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BookOpenText,
  Check,
  ClipboardList,
  Eye,
  HelpCircle,
  Lock,
  MessageSquareText,
  Plus,
  ShieldCheck,
  Smile,
  TrendingUp,
  UtensilsCrossed,
} from "lucide-react";
import { Skeleton, buttonClass } from "@/components/ui";
import { useLang, useTheme } from "@/components/providers";
import { useAdminAuth } from "@/components/admin-auth";
import {
  DEMO_STATS,
  TOP_QUESTIONS,
  TOP_RECOMMENDED,
  getMenuById,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function DashboardView() {
  const { t, lang } = useLang();
  const { theme } = useTheme();
  const { session } = useAdminAuth();
  const [loading, setLoading] = useState(true);

  const isManager = session?.role === "manager";
  const roleLabel = isManager ? t("adminLogin.roleManager") : t("adminLogin.roleMarketing");
  const permissions: Array<{ labelKey: string; allowed: boolean }> = [
    { labelKey: "admin.permDashboard", allowed: true },
    { labelKey: "admin.permRunEval", allowed: true },
    isManager
      ? { labelKey: "admin.permManageMenu", allowed: true }
      : { labelKey: "admin.permViewMenu", allowed: true },
    // Ketersediaan menu boleh diubah oleh Manajer maupun Store Leader
    ...(isManager ? [] : [{ labelKey: "admin.permToggleMenu", allowed: true }]),
    isManager
      ? { labelKey: "admin.permManageFaq", allowed: true }
      : { labelKey: "admin.permAddFaq", allowed: true },
    ...(isManager
      ? []
      : [
          { labelKey: "admin.permManageMenuLocked", allowed: false },
          { labelKey: "admin.permEditFaq", allowed: false },
        ]),
  ];

  useEffect(() => {
    const id = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(id);
  }, []);

  const dark = theme === "dark";
  const axisColor = dark ? "#C9BFB2" : "#6B5B4E";
  const gridColor = dark ? "rgba(201,162,94,0.14)" : "rgba(201,162,94,0.22)";
  const brewBar = dark ? "#5BB894" : "#00704A";
  const goldBar = dark ? "#C9A25E" : "#C9A25E";

  const questions = TOP_QUESTIONS.map((q) => ({ name: q.topic[lang], count: q.count }));
  const recommended = TOP_RECOMMENDED.map((r) => ({
    name: getMenuById(r.menuId)?.name ?? r.menuId,
    count: r.count,
  }));
  const feedback = [
    { name: t("admin.positive"), value: DEMO_STATS.feedbackPositive, color: dark ? "#5BB894" : "#2F7A4C" },
    { name: t("admin.negative"), value: DEMO_STATS.feedbackNegative, color: dark ? "#E58A8A" : "#B83A3A" },
  ];

  const tooltipStyle = {
    backgroundColor: "var(--c-warm-white)",
    border: "1px solid var(--c-gold-line)",
    borderRadius: 12,
    color: "var(--c-roast)",
    fontSize: 13,
    boxShadow: "var(--c-shadow-warm)",
  };

  const stats = [
    {
      label: t("admin.statConversations"),
      value: String(DEMO_STATS.conversations),
      delta: t("admin.statConversationsDelta"),
      icon: MessageSquareText,
      numeric: true,
    },
    {
      label: t("admin.statTopQuestion"),
      value: questions[0]?.name ?? "-",
      delta: `${TOP_QUESTIONS[0].count}× · ${t("admin.statTopQuestionDelta")}`,
      icon: HelpCircle,
      numeric: false,
    },
    {
      label: t("admin.statTopMenu"),
      value: recommended[0]?.name ?? "-",
      delta: `${TOP_RECOMMENDED[0].count}× ${t("admin.statTopMenuDelta")}`,
      icon: UtensilsCrossed,
      numeric: false,
    },
    {
      label: t("admin.statPositive"),
      value: `${DEMO_STATS.positiveRatio}%`,
      delta: t("admin.statPositiveDelta"),
      icon: Smile,
      numeric: true,
    },
  ];

  return (
    <div>
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brew dark:text-mist">{t("admin.shellTitle")}</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-roast sm:text-4xl">{t("admin.dashTitle")}</h1>
          <p className="mt-2 text-mocha">{t("admin.dashSubtitle")}</p>
        </div>
      </div>

      {/* Hak akses peran & aksi cepat: pembeda dashboard Manajer vs Store Leader */}
      <section aria-label={t("admin.accessTitle")} className="card-warm mt-6 overflow-hidden rounded-3xl">
        <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-forest text-gold">
                <ShieldCheck className="size-5" aria-hidden />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-2xl text-roast">{t("admin.accessTitle")}</h2>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em]",
                      isManager ? "bg-gold text-[#2B2118]" : "bg-forest text-gold"
                    )}
                  >
                    {roleLabel}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-mocha">
                  {isManager ? t("admin.managerAccessNote") : t("admin.marketingAccessNote")}
                </p>
              </div>
            </div>

            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {permissions.map((perm) => (
                <li
                  key={perm.labelKey}
                  className={cn(
                    "flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-sm",
                    perm.allowed
                      ? "border-matcha/35 bg-matcha/10 text-roast"
                      : "border-berry/25 bg-berry/5 text-mocha"
                  )}
                >
                  <span
                    className={cn(
                      "grid size-6 shrink-0 place-items-center rounded-full",
                      perm.allowed ? "bg-matcha text-[#14201C]" : "bg-berry/15 text-berry-soft"
                    )}
                  >
                    {perm.allowed ? (
                      <Check className="size-3.5" strokeWidth={3} aria-hidden />
                    ) : (
                      <Lock className="size-3.5" aria-hidden />
                    )}
                  </span>
                  <span className="min-w-0 flex-1 leading-snug">{t(perm.labelKey)}</span>
                  <span className="shrink-0 text-[0.625rem] font-semibold uppercase tracking-[0.08em]">
                    {perm.allowed ? t("admin.allowed") : t("admin.notAllowed")}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-goldline bg-surface-2/50 p-5 sm:p-6 lg:border-l lg:border-t-0">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-mocha">
              <TrendingUp className="size-3.5 text-gold" aria-hidden />
              {t("admin.quickActions")}
            </h3>
            <div className="mt-4 flex flex-col gap-2.5">
              {isManager ? (
                <>
                  <Link href="/admin/menu?new=1" className={buttonClass("primary", "md", "w-full")}>
                    <Plus className="size-4" aria-hidden />
                    {t("admin.addMenu")}
                  </Link>
                  <Link href="/admin/menu" className={buttonClass("secondary", "md", "w-full")}>
                    <UtensilsCrossed className="size-4" aria-hidden />
                    {t("admin.navMenu")}
                  </Link>
                  <Link href="/admin/faq" className={buttonClass("secondary", "md", "w-full")}>
                    <BookOpenText className="size-4" aria-hidden />
                    {t("admin.navFaq")}
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/admin/menu" className={buttonClass("primary", "md", "w-full")}>
                    <Eye className="size-4" aria-hidden />
                    {t("admin.quickViewMenu")}
                  </Link>
                  <Link href="/admin/faq?new=1" className={buttonClass("secondary", "md", "w-full")}>
                    <Plus className="size-4" aria-hidden />
                    {t("admin.addFaq")}
                  </Link>
                  <Link href="/admin/log-evaluasi" className={buttonClass("secondary", "md", "w-full")}>
                    <ClipboardList className="size-4" aria-hidden />
                    {t("admin.navLog")}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stat cards */}
      {loading ? (
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-busy="true">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card-warm rounded-3xl p-5">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="mt-4 h-8 w-3/4" />
              <Skeleton className="mt-3 h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((s) => (
            <article key={s.label} className="card-warm relative overflow-hidden rounded-3xl p-5">
              <div aria-hidden className="absolute -right-6 -top-6 size-20 rounded-full bg-gold/10" />
              <div className="relative flex items-start justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-mocha">{s.label}</p>
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-forest text-gold">
                  <s.icon className="size-4" aria-hidden />
                </span>
              </div>
              <p className={`relative mt-3 ${s.numeric ? "price-num text-4xl font-semibold" : "font-display text-2xl font-semibold leading-tight"} text-roast`}>
                {s.value}
              </p>
              <p className="relative mt-2 flex items-center gap-1.5 text-xs text-mocha">
                <TrendingUp className="size-3.5 shrink-0 text-matcha-strong dark:text-matcha" aria-hidden />
                {s.delta}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* Charts */}
      {loading ? (
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          <div className="card-warm rounded-3xl p-5 lg:col-span-2"><Skeleton className="h-5 w-48" /><Skeleton className="mt-5 h-72 w-full" /></div>
          <div className="card-warm rounded-3xl p-5"><Skeleton className="h-5 w-40" /><Skeleton className="mx-auto mt-5 size-48 rounded-full" /></div>
          <div className="card-warm rounded-3xl p-5 lg:col-span-3"><Skeleton className="h-5 w-56" /><Skeleton className="mt-5 h-60 w-full" /></div>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {/* Pertanyaan terpopuler */}
          <ChartCard title={t("admin.chartQuestions")} subtitle={t("admin.chartQuestionsSub")} className="lg:col-span-2">
            <div role="img" aria-label={t("admin.chartQuestions")} className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={questions} layout="vertical" margin={{ top: 4, right: 18, bottom: 4, left: 8 }}>
                  <CartesianGrid horizontal={false} stroke={gridColor} />
                  <XAxis type="number" tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <YAxis type="category" dataKey="name" width={128} tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--c-gold-line)" }} />
                  <Bar dataKey="count" fill={brewBar} radius={[0, 8, 8, 0]} barSize={18} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <DataTable
              caption={t("admin.chartQuestions")}
              head={[lang === "id" ? "Topik" : "Topic", lang === "id" ? "Jumlah" : "Count"]}
              rows={questions.map((q) => [q.name, String(q.count)])}
            />
          </ChartCard>

          {/* Feedback */}
          <ChartCard title={t("admin.chartFeedback")} subtitle={t("admin.chartFeedbackSub")}>
            <div className="relative mx-auto h-56 w-full max-w-[260px]" role="img" aria-label={`${t("admin.chartFeedback")}: ${DEMO_STATS.positiveRatio}% ${t("admin.positive")}`}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={feedback} dataKey="value" nameKey="name" innerRadius={64} outerRadius={92} paddingAngle={2} stroke="none" isAnimationActive={false}>
                    {feedback.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
                <div>
                  <p className="price-num font-display text-4xl font-bold text-roast">{DEMO_STATS.positiveRatio}%</p>
                  <p className="text-xs text-mocha">{t("admin.positive")}</p>
                </div>
              </div>
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              {feedback.map((f) => (
                <li key={f.name} className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-mocha">
                    <span aria-hidden className="size-2.5 rounded-full" style={{ backgroundColor: f.color }} />
                    {f.name}
                  </span>
                  <span className="price-num font-semibold text-roast">{f.value}</span>
                </li>
              ))}
            </ul>
            <DataTable
              caption={t("admin.chartFeedback")}
              head={[t("admin.colFeedback"), lang === "id" ? "Jumlah" : "Count"]}
              rows={feedback.map((f) => [f.name, String(f.value)])}
            />
          </ChartCard>

          {/* Menu sering direkomendasikan */}
          <ChartCard title={t("admin.chartMenu")} subtitle={t("admin.chartMenuSub")} className="lg:col-span-3">
            <div role="img" aria-label={t("admin.chartMenu")} className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={recommended} margin={{ top: 8, right: 12, bottom: 4, left: 0 }}>
                  <CartesianGrid vertical={false} stroke={gridColor} />
                  <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} interval={0} />
                  <YAxis tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} width={32} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--c-gold-line)" }} />
                  <Bar dataKey="count" fill={goldBar} radius={[8, 8, 0, 0]} barSize={36} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <DataTable
              caption={t("admin.chartMenu")}
              head={[t("admin.colName"), lang === "id" ? "Jumlah rekomendasi" : "Recommendations"]}
              rows={recommended.map((r) => [r.name, String(r.count)])}
            />
          </ChartCard>
        </div>
      )}
    </div>
  );
}

function ChartCard({
  title,
  subtitle,
  className,
  children,
}: {
  title: string;
  subtitle: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`card-warm rounded-3xl p-5 sm:p-6 ${className ?? ""}`}>
      <h2 className="font-display text-2xl text-roast">{title}</h2>
      <p className="mt-1 text-sm text-mocha">{subtitle}</p>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function DataTable({ caption, head, rows }: { caption: string; head: string[]; rows: string[][] }) {
  const { t } = useLang();
  return (
    <details className="mt-4 text-sm">
      <summary className="cursor-pointer text-xs font-semibold text-brew underline-offset-4 hover:underline dark:text-mist">
        {t("admin.tableAlternative")}
      </summary>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[320px] border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-goldline">
              {head.map((h, i) => (
                <th key={h} scope="col" className={`py-2 font-semibold text-roast ${i === head.length - 1 ? "text-right" : ""}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-b border-goldline/60 last:border-0">
                {r.map((c, i) => (
                  <td key={i} className={`py-2 text-mocha ${i === r.length - 1 ? "price-num text-right" : ""}`}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
