"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Citrus,
  Coffee,
  Cookie,
  History,
  Milk,
  RotateCcw,
  Save,
  ShieldAlert,
  Sparkles,
  Trash2,
  Wallet,
} from "lucide-react";
import { Button, Price, buttonClass } from "@/components/ui";
import { MenuCard } from "@/components/menu-card";
import { useLang, useStore, useToast } from "@/components/providers";
import {
  ALLERGENS,
  ALLERGEN_LABEL,
  CAFFEINE_LABEL,
  DEFAULT_PREFERENCES,
  MENU_ITEMS,
  MILK_LABEL,
  type AllergenId,
  type CaffeineLevel,
  type MenuItem,
  type Preferences,
} from "@/lib/mock-data";
import { cn, formatDate, formatRupiah, readJson, uid, writeJson } from "@/lib/utils";

const TASTES: Array<{ value: Preferences["taste"]; key: string; icon: typeof Coffee }> = [
  { value: "manis", key: "prefs.sweet", icon: Cookie },
  { value: "pahit", key: "prefs.bitter", icon: Coffee },
  { value: "segar", key: "prefs.fresh", icon: Citrus },
];

const CAFFEINES: Array<{ value: Preferences["caffeine"]; key: string }> = [
  { value: "any", key: "prefs.any" },
  { value: "bebas", key: "prefs.caffeineBebas" },
  { value: "rendah", key: "prefs.rendah" },
  { value: "sedang", key: "prefs.sedang" },
  { value: "tinggi", key: "prefs.tinggi" },
];

const MILKS: Array<{ value: Preferences["milk"]; key: string }> = [
  { value: "any", key: "prefs.any" },
  { value: "regular", key: "prefs.milkRegular" },
  { value: "oat", key: "prefs.milkOat" },
  { value: "soy", key: "prefs.milkSoy" },
  { value: "none", key: "prefs.milkNone" },
];

const RECO_HISTORY_KEY = "brewbuddy:recoHistory";
const MAX_RECO_HISTORY = 8;
const CAFFEINE_RANK: Record<CaffeineLevel, number> = { bebas: 0, rendah: 1, sedang: 2, tinggi: 3 };

interface RecoHistoryEntry {
  id: string;
  at: string;
  prefs: Preferences;
  menuIds: string[];
}

/** Rekomendasi menu langsung dari preferensi (filter keras + skor kecocokan). */
function recommendMenus(prefs: Preferences): MenuItem[] {
  const maxRank = prefs.caffeine === "any" ? 3 : CAFFEINE_RANK[prefs.caffeine];
  const excluded = new Set<AllergenId>(prefs.allergens);
  if (prefs.milk === "none") excluded.add("susu");

  return MENU_ITEMS.map((item) => {
    let score = 0;
    if (prefs.taste !== "any" && item.tags.includes(prefs.taste)) score += 3;
    if (prefs.caffeine !== "any" && item.caffeineLevel === prefs.caffeine) score += 1;
    if (item.popular) score += 1;
    return { item, score };
  })
    .filter(
      ({ item }) =>
        item.price <= prefs.budgetMax &&
        CAFFEINE_RANK[item.caffeineLevel] <= maxRank &&
        !item.allergens.some((a) => excluded.has(a))
    )
    .sort(
      (a, b) =>
        b.score - a.score ||
        Number(b.item.popular ?? false) - Number(a.item.popular ?? false) ||
        a.item.price - b.item.price
    )
    .map(({ item }) => item);
}

function preferenceSummary(p: Preferences, lang: "id" | "en", t: (k: string) => string): string[] {
  const parts: string[] = [];
  parts.push(p.taste === "any" ? t("prefs.any") : t(TASTES.find((x) => x.value === p.taste)?.key ?? "prefs.any"));
  parts.push(p.caffeine === "any" ? t("prefs.any") : CAFFEINE_LABEL[p.caffeine][lang]);
  if (p.milk !== "any") parts.push(MILK_LABEL[p.milk][lang]);
  parts.push(formatRupiah(p.budgetMax));
  if (p.allergens.length) {
    parts.push(`${t("prefs.allergens")}: ${p.allergens.map((a) => ALLERGEN_LABEL[a][lang]).join(", ")}`);
  }
  return parts;
}

export function PreferencesView() {
  const { t, lang } = useLang();
  const { toast } = useToast();
  const { preferences, savePreferences, resetPreferences, hydrated } = useStore();

  const [form, setForm] = useState<Preferences>(DEFAULT_PREFERENCES);
  const [loaded, setLoaded] = useState(false);
  const [history, setHistory] = useState<RecoHistoryEntry[]>([]);

  useEffect(() => {
    if (hydrated && !loaded) {
      setForm(preferences);
      setLoaded(true);
    }
  }, [hydrated, loaded, preferences]);

  // Muat riwayat rekomendasi dari perangkat
  useEffect(() => {
    setHistory(readJson<RecoHistoryEntry[]>(RECO_HISTORY_KEY, []));
  }, []);

  // Rekomendasi live: berubah setiap preferensi di form diubah
  const recommended = useMemo(() => recommendMenus(form), [form]);

  const update = <K extends keyof Preferences>(key: K, value: Preferences[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const toggleAllergen = (a: AllergenId) =>
    setForm((prev) => ({
      ...prev,
      allergens: prev.allergens.includes(a) ? prev.allergens.filter((x) => x !== a) : [...prev.allergens, a],
    }));

  const handleSave = () => {
    savePreferences(form);
    // Catat snapshot preferensi + menu yang direkomendasikan ke riwayat
    const entry: RecoHistoryEntry = {
      id: uid("rh"),
      at: new Date().toISOString(),
      prefs: { ...form, allergens: [...form.allergens] },
      menuIds: recommended.slice(0, 3).map((item) => item.id),
    };
    setHistory((prev) => {
      const next = [entry, ...prev].slice(0, MAX_RECO_HISTORY);
      writeJson(RECO_HISTORY_KEY, next);
      return next;
    });
    toast(t("prefs.savedToast"), "success");
  };

  const handleReset = () => {
    resetPreferences();
    setForm(DEFAULT_PREFERENCES);
    toast(t("prefs.resetToast"), "info");
  };

  const clearHistory = () => {
    setHistory([]);
    writeJson(RECO_HISTORY_KEY, []);
    toast(t("prefs.historyCleared"), "info");
  };

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brew dark:text-mist">{t("nav.preferences")}</p>
          <h1 className="mt-1 font-display text-4xl font-bold text-roast sm:text-5xl">{t("prefs.title")}</h1>
          <p className="mt-2 text-mocha">{t("prefs.subtitle")}</p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
          {/* Form */}
          <div className="space-y-5">
            {/* Selera */}
            <section className="card-warm rounded-3xl p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-forest text-gold"><Sparkles className="size-5" aria-hidden /></span>
                <div>
                  <h2 className="font-display text-2xl text-roast">{t("prefs.taste")}</h2>
                  <p className="text-sm text-mocha">{t("prefs.tasteHint")}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {TASTES.map((opt) => {
                  const active = form.taste === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => update("taste", active ? "any" : opt.value)}
                      className={cn(
                        "flex min-h-14 items-center gap-3 rounded-2xl border px-4 py-3 text-left font-medium transition-all duration-200 active:scale-[0.98]",
                        active
                          ? "border-brew bg-brew/10 text-roast shadow-warm dark:border-mist dark:bg-mist/10"
                          : "border-goldline bg-surface-2/50 text-roast hover:border-gold/60"
                      )}
                    >
                      <opt.icon className={cn("size-5 shrink-0", active ? "text-brew dark:text-mist" : "text-mocha")} aria-hidden />
                      <span>{t(opt.key)}</span>
                      {active && <Check className="ml-auto size-4 text-brew dark:text-mist" aria-hidden />}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Kafein */}
            <section className="card-warm rounded-3xl p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-forest text-gold"><Coffee className="size-5" aria-hidden /></span>
                <div>
                  <h2 className="font-display text-2xl text-roast">{t("prefs.caffeine")}</h2>
                  <p className="text-sm text-mocha">{t("prefs.caffeineHint")}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {CAFFEINES.map((opt) => {
                  const active = form.caffeine === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => update("caffeine", opt.value as Preferences["caffeine"])}
                      className={cn(
                        "min-h-11 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.97]",
                        active
                          ? "border-brew bg-brew text-white dark:border-mist dark:bg-mist/20 dark:text-ondark"
                          : "border-goldline bg-surface text-roast hover:border-gold/60"
                      )}
                    >
                      {t(opt.key)}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Susu */}
            <section className="card-warm rounded-3xl p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-forest text-gold"><Milk className="size-5" aria-hidden /></span>
                <div>
                  <h2 className="font-display text-2xl text-roast">{t("prefs.milk")}</h2>
                  <p className="text-sm text-mocha">{t("prefs.milkHint")}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
                {MILKS.map((opt) => {
                  const active = form.milk === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => update("milk", opt.value as Preferences["milk"])}
                      className={cn(
                        "min-h-11 rounded-2xl border px-3 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.97]",
                        active
                          ? "border-brew bg-brew/10 text-roast dark:border-mist dark:bg-mist/10"
                          : "border-goldline bg-surface-2/50 text-roast hover:border-gold/60"
                      )}
                    >
                      {t(opt.key)}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Alergen */}
            <section className="card-warm rounded-3xl p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-caramel/20 text-caramel"><ShieldAlert className="size-5" aria-hidden /></span>
                <div>
                  <h2 className="font-display text-2xl text-roast">{t("prefs.allergens")}</h2>
                  <p className="text-sm text-mocha">{t("prefs.allergensHint")}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {ALLERGENS.map((a) => {
                  const active = form.allergens.includes(a);
                  return (
                    <button
                      key={a}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleAllergen(a)}
                      className={cn(
                        "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.97]",
                        active
                          ? "border-caramel bg-caramel text-[#2B2118]"
                          : "border-goldline bg-surface text-roast hover:border-gold/60"
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "grid size-4 place-items-center rounded border",
                          active ? "border-[#2B2118] bg-[#2B2118] text-caramel" : "border-gold/60 bg-transparent"
                        )}
                      >
                        {active && <Check className="size-3" strokeWidth={3} />}
                      </span>
                      {ALLERGEN_LABEL[a][lang]}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Budget */}
            <section className="card-warm rounded-3xl p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-forest text-gold"><Wallet className="size-5" aria-hidden /></span>
                <div>
                  <h2 className="font-display text-2xl text-roast">{t("prefs.budget")}</h2>
                  <p className="text-sm text-mocha">{t("prefs.budgetHint")}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
                <label className="flex-1">
                  <span className="sr-only">{t("prefs.budget")}</span>
                  <input
                    type="range"
                    min={15000}
                    max={100000}
                    step={5000}
                    value={form.budgetMax}
                    onChange={(e) => update("budgetMax", Number(e.target.value))}
                    className="h-2 w-full cursor-pointer accent-[var(--c-brew-green)]"
                  />
                  <span className="mt-1 flex justify-between text-[0.6875rem] text-mocha">
                    <span>{formatRupiah(15000)}</span>
                    <span>{formatRupiah(100000)}</span>
                  </span>
                </label>
                <div className="flex items-center gap-2">
                  <label htmlFor="budget-input" className="sr-only">{t("prefs.budget")}</label>
                  <input
                    id="budget-input"
                    type="number"
                    min={10000}
                    max={200000}
                    step={5000}
                    value={form.budgetMax}
                    onChange={(e) => update("budgetMax", Math.max(0, Number(e.target.value) || 0))}
                    className="h-12 w-36 rounded-2xl border border-goldline bg-surface px-3 text-right text-base font-semibold price-num text-roast focus:border-brew focus:outline-none"
                  />
                </div>
              </div>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold/15 px-3.5 py-1.5 text-sm font-semibold text-roast">
                <Price value={form.budgetMax} /> <span className="font-normal text-mocha">/ {lang === "id" ? "porsi" : "serving"}</span>
              </p>
            </section>
          </div>

          {/* Ringkasan sticky */}
          <aside className="lg:sticky lg:top-20 lg:h-fit">
            <div className="card-warm rounded-3xl p-5">
              <h2 className="font-display text-2xl text-roast">{t("prefs.summary")}</h2>
              <span aria-hidden className="mt-2 block h-px w-10 bg-gold" />
              <dl className="mt-4 space-y-3 text-sm">
                <SummaryRow label={t("prefs.taste")} value={form.taste === "any" ? t("prefs.any") : t(TASTES.find((x) => x.value === form.taste)!.key)} />
                <SummaryRow label={t("prefs.caffeine")} value={form.caffeine === "any" ? t("prefs.any") : CAFFEINE_LABEL[form.caffeine as CaffeineLevel][lang]} />
                <SummaryRow label={t("prefs.milk")} value={form.milk === "any" ? t("prefs.any") : MILK_LABEL[form.milk][lang]} />
                <SummaryRow
                  label={t("prefs.allergens")}
                  value={form.allergens.length ? form.allergens.map((a) => ALLERGEN_LABEL[a][lang]).join(", ") : t("admin.none")}
                />
                <SummaryRow label={t("prefs.budget")} value={formatRupiah(form.budgetMax)} />
              </dl>

              <div className="mt-6 space-y-2.5">
                <Button variant="primary" size="md" className="w-full" onClick={handleSave}>
                  <Save className="size-4" aria-hidden />
                  {t("prefs.save")}
                </Button>
                <Link href="/chat" className={buttonClass("secondary", "md", "w-full")}>
                  <Coffee className="size-4" aria-hidden />
                  {t("common.startChat")}
                </Link>
                <Button variant="ghost" size="sm" className="w-full" onClick={handleReset}>
                  <RotateCcw className="size-4" aria-hidden />
                  {t("prefs.reset")}
                </Button>
              </div>
            </div>

            <AnimatePresence>
              {hydrated && JSON.stringify(preferences) !== JSON.stringify(form) && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-xs leading-relaxed text-roast"
                >
                  {lang === "id"
                    ? "Ada perubahan yang belum disimpan. Tekan Simpan preferensi agar rekomendasi menyesuaikan."
                    : "You have unsaved changes. Press Save preferences so recommendations can adapt."}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="mt-4 rounded-2xl border border-dashed border-goldline p-4 text-xs leading-relaxed text-mocha">
              <p>
                {lang === "id"
                  ? "Preferensi hanya tersimpan di browser ini (localStorage) dan dipakai untuk menyaring katalog menu di Chat."
                  : "Preferences are stored only in this browser (localStorage) and used to filter the menu catalog in Chat."}
              </p>
            </div>
          </aside>
        </div>

        {/* Rekomendasi menu langsung dari preferensi */}
        <section aria-labelledby="reco-heading" className="mt-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brew dark:text-mist">
                <Sparkles className="size-3.5 text-gold" aria-hidden />
                {t("prefs.recoTitle")}
              </p>
              <h2 id="reco-heading" className="mt-1 font-display text-2xl font-semibold text-roast sm:text-3xl">
                {t("prefs.recoTitle")}
              </h2>
              <p className="mt-1 text-sm text-mocha">{t("prefs.recoSubtitle")}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-goldline bg-surface px-3.5 py-2 text-xs font-semibold text-roast">
                <span className="price-num text-brew dark:text-mist">{recommended.length}</span> {t("prefs.recoCount")}
              </span>
              <Link href="/katalog" className={buttonClass("secondary", "sm")}>
                {t("prefs.recoCta")}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>

          {recommended.length === 0 ? (
            <div className="card-warm mt-5 rounded-3xl px-6 py-10 text-center">
              <h3 className="font-display text-xl font-semibold text-roast">{t("prefs.recoEmptyTitle")}</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-mocha">{t("prefs.recoEmptyDesc")}</p>
            </div>
          ) : (
            <>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {recommended.slice(0, 6).map((item) => (
                  <MenuCard key={item.id} item={item} className="h-full" />
                ))}
              </div>
              <p className="mt-3 text-xs text-mocha">{t("prefs.recoNote")}</p>
            </>
          )}
        </section>

        {/* Riwayat rekomendasi yang tercatat saat preferensi disimpan */}
        <section aria-labelledby="reco-history-heading" className="mt-10">
          <div className="card-warm rounded-3xl p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-forest text-gold">
                  <History className="size-5" aria-hidden />
                </span>
                <div>
                  <h2 id="reco-history-heading" className="font-display text-2xl text-roast">
                    {t("prefs.historyTitle")}
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm text-mocha">{t("prefs.historySubtitle")}</p>
                </div>
              </div>
              {history.length > 0 && (
                <Button variant="ghost" size="sm" onClick={clearHistory}>
                  <Trash2 className="size-4" aria-hidden />
                  {t("prefs.historyClear")}
                </Button>
              )}
            </div>

            {history.length === 0 ? (
              <p className="mt-5 rounded-2xl border border-dashed border-goldline bg-surface-2/50 p-5 text-sm leading-relaxed text-mocha">
                {t("prefs.historyEmpty")}
              </p>
            ) : (
              <ol className="mt-5 space-y-3">
                {history.map((entry) => {
                  const items = entry.menuIds
                    .map((id) => MENU_ITEMS.find((m) => m.id === id))
                    .filter((m): m is MenuItem => Boolean(m));
                  return (
                    <li key={entry.id} className="rounded-2xl border border-goldline bg-surface-2/50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brew dark:text-mist">
                        {formatDate(entry.at, lang)}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {preferenceSummary(entry.prefs, lang, t).map((part, i) => (
                          <span key={`${part}-${i}`} className="rounded-full bg-surface px-2.5 py-1 text-xs text-mocha">
                            {part}
                          </span>
                        ))}
                      </div>

                      {items.length === 0 ? (
                        <p className="mt-3 text-sm text-mocha">{t("prefs.historyNoMatch")}</p>
                      ) : (
                        <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
                          {items.map((item) => (
                            <li key={item.id} className="flex items-center gap-3 rounded-2xl border border-goldline bg-surface p-2.5">
                              {item.image && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  loading="lazy"
                                  decoding="async"
                                  className="size-14 shrink-0 rounded-xl object-cover"
                                />
                              )}
                              <div className="min-w-0">
                                <p className="line-clamp-2 text-sm font-semibold leading-snug text-roast">{item.name}</p>
                                <Price value={item.price} className="mt-0.5 block text-xs text-mocha" />
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-goldline pb-2.5 last:border-0 last:pb-0">
      <dt className="text-mocha">{label}</dt>
      <dd className="text-right font-medium text-roast">{value}</dd>
    </div>
  );
}
