"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Filter, Heart, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { Badge, Button, EmptyState, Modal, Price, Skeleton, buttonClass, inputClass } from "@/components/ui";
import { MenuCard } from "@/components/menu-card";
import { useLang, useStore } from "@/components/providers";
import {
  ALLERGEN_LABEL,
  CAFFEINE_LABEL,
  CATEGORY_LABEL,
  CATEGORY_ORDER,
  MENU_ITEMS,
  TAG_LABEL,
  type CaffeineLevel,
  type CategoryId,
  type MenuItem,
} from "@/lib/mock-data";
import { cn, formatRupiah } from "@/lib/utils";

type CatFilter = CategoryId | "all";
type CaffFilter = CaffeineLevel | "semua";
type SortKey = "popular" | "low" | "high";
const PRICE_MIN = 20000;
const PRICE_MAX = 60000;

export function CatalogView() {
  const { t, lang } = useLang();
  const { isFavorite, toggleFavorite } = useStore();
  const reduce = useReducedMotion() ?? false;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CatFilter>("all");
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [caffeine, setCaffeine] = useState<CaffFilter>("semua");
  const [sort, setSort] = useState<SortKey>("popular");
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);
  // Popup detail menu (animasi): item disimpan agar animasi keluar tetap mulus
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailItem, setDetailItem] = useState<MenuItem | null>(null);
  const detailFav = detailItem ? isFavorite(detailItem.id) : false;

  const openDetail = (item: MenuItem) => {
    setDetailItem(item);
    setDetailOpen(true);
  };

  /* Skeleton shimmer singkat untuk mensimulasikan pemuatan katalog (demo) */
  useEffect(() => {
    const id = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(id);
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: MENU_ITEMS.length };
    for (const c of CATEGORY_ORDER) map[c] = MENU_ITEMS.filter((m) => m.category === c).length;
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = MENU_ITEMS.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (item.price > maxPrice) return false;
      if (caffeine !== "semua" && item.caffeineLevel !== caffeine) return false;
      if (q) {
        const hay = [
          item.name,
          item.desc.id,
          item.desc.en,
          ...item.tags.map((x) => `${TAG_LABEL[x].id} ${TAG_LABEL[x].en} ${x}`),
          ...item.allergens.map((x) => `${ALLERGEN_LABEL[x].id} ${ALLERGEN_LABEL[x].en} ${x}`),
          CATEGORY_LABEL[item.category].id,
          CATEGORY_LABEL[item.category].en,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const sorted = [...list];
    if (sort === "low") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "high") sorted.sort((a, b) => b.price - a.price);
    else sorted.sort((a, b) => Number(b.popular ?? false) - Number(a.popular ?? false) || a.price - b.price);
    return sorted;
  }, [query, category, maxPrice, caffeine, sort]);

  const activeFilterCount =
    (category !== "all" ? 1 : 0) + (maxPrice < PRICE_MAX ? 1 : 0) + (caffeine !== "semua" ? 1 : 0) + (query.trim() ? 1 : 0);

  const reset = () => {
    setQuery("");
    setCategory("all");
    setMaxPrice(PRICE_MAX);
    setCaffeine("semua");
    setSort("popular");
  };

  const filterPanel = (
    <div className="space-y-6">
      {/* Kategori */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-mocha">{t("catalog.category")}</h3>
        <div className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:items-stretch">
          {(["all", ...CATEGORY_ORDER] as CatFilter[]).map((c) => {
            const label = c === "all" ? (lang === "id" ? "Semua kategori" : "All categories") : CATEGORY_LABEL[c][lang];
            const active = category === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c)}
                className={cn(
                  "flex min-h-10 items-center justify-between gap-3 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors lg:rounded-xl",
                  active
                    ? "border-brew bg-brew text-white dark:border-mist dark:bg-mist/20 dark:text-ondark"
                    : "border-goldline bg-surface text-roast hover:border-gold/60"
                )}
              >
                <span>{label}</span>
                <span className={cn("price-num text-xs", active ? "text-white/80 dark:text-ondark/70" : "text-mocha")}>{counts[c]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Harga */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-mocha">{t("catalog.priceMax")}</h3>
          <span className="price-num rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-roast">{formatRupiah(maxPrice)}</span>
        </div>
        <label className="mt-4 block">
          <span className="sr-only">{t("catalog.priceMax")}</span>
          <input
            type="range"
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={5000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="h-2 w-full cursor-pointer accent-[var(--c-brew-green)]"
          />
        </label>
        <div className="mt-1 flex justify-between text-[0.6875rem] text-mocha">
          <span>{formatRupiah(PRICE_MIN)}</span>
          <span>{formatRupiah(PRICE_MAX)}+</span>
        </div>
      </div>

      {/* Kafein */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-mocha">{t("catalog.caffeine")}</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {(["semua", "bebas", "rendah", "sedang", "tinggi"] as CaffFilter[]).map((c) => {
            const active = caffeine === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCaffeine(c)}
                className={cn(
                  "min-h-10 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "border-brew bg-brew text-white dark:border-mist dark:bg-mist/20 dark:text-ondark"
                    : "border-goldline bg-surface text-roast hover:border-gold/60"
                )}
              >
                {CAFFEINE_LABEL[c][lang]}
              </button>
            );
          })}
        </div>
      </div>

      <Button variant="secondary" size="sm" onClick={reset} className="w-full">
        <RotateCcw className="size-4" aria-hidden />
        {t("catalog.reset")}
      </Button>
    </div>
  );

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Heading */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brew dark:text-mist">{t("catalog.overline")}</p>
            <h1 className="mt-1 font-display text-4xl font-bold text-roast sm:text-5xl">{t("catalog.title")}</h1>
            <p className="mt-2 text-mocha">{t("catalog.subtitle")}</p>
          </div>
          <Badge variant="gold" className="w-fit">{MENU_ITEMS.length} {lang === "id" ? "contoh menu" : "sample items"}</Badge>
        </div>

        {/* Pencarian */}
        <div className="relative mb-6">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-mocha" aria-hidden />
          <label htmlFor="catalog-search" className="sr-only">{t("catalog.searchLabel")}</label>
          <input
            id="catalog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("catalog.searchPlaceholder")}
            className={cn(inputClass, "h-13 rounded-full pl-12 pr-4 text-base shadow-warm")}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">
          {/* Sidebar filter desktop */}
          <aside className="card-warm sticky top-20 hidden h-fit rounded-3xl p-5 lg:block">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-xl text-roast">
                <SlidersHorizontal className="size-4 text-gold" aria-hidden />
                {t("catalog.filters")}
              </h2>
              {activeFilterCount > 0 && <Badge variant="brew">{activeFilterCount}</Badge>}
            </div>
            {filterPanel}
          </aside>

          {/* Hasil */}
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-mocha" role="status" aria-live="polite">
                <span className="price-num font-semibold text-roast">{filtered.length}</span> {t("catalog.results")}
              </p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setFiltersOpen(true)}>
                  <Filter className="size-4" aria-hidden />
                  {t("catalog.filters")}
                  {activeFilterCount > 0 && (
                    <span className="price-num ml-1 grid size-5 place-items-center rounded-full bg-gold text-[0.6875rem] text-[#2B2118]">{activeFilterCount}</span>
                  )}
                </Button>
                <label className="flex items-center gap-2 text-xs text-mocha">
                  <span className="sr-only sm:not-sr-only">{t("catalog.sort")}</span>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortKey)}
                    aria-label={t("catalog.sort")}
                    className="h-10 cursor-pointer rounded-full border border-goldline bg-surface px-3 text-sm font-medium text-roast"
                  >
                    <option value="popular">{t("catalog.sortPopular")}</option>
                    <option value="low">{t("catalog.sortLow")}</option>
                    <option value="high">{t("catalog.sortHigh")}</option>
                  </select>
                </label>
              </div>
            </div>

            {loading ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-busy="true" aria-label={t("catalog.loading")}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="card-warm overflow-hidden rounded-3xl">
                    <Skeleton className="aspect-[16/10] w-full rounded-none" />
                    <div className="space-y-3 p-5">
                      <Skeleton className="h-3 w-20" />
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-5/6" />
                      <div className="flex justify-between pt-3">
                        <Skeleton className="h-6 w-24" />
                        <Skeleton className="h-4 w-16" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <EmptyState
                title={t("catalog.emptyTitle")}
                description={t("catalog.emptyDesc")}
                action={
                  <Button variant="primary" size="md" onClick={reset}>
                    <RotateCcw className="size-4" aria-hidden />
                    {t("catalog.emptyCta")}
                  </Button>
                }
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((item) => (
                  <MenuCard key={item.id} item={item} className="h-full" onOpen={openDetail} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal filter mobile */}
      <Modal
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        title={t("catalog.filters")}
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={reset}>
              <RotateCcw className="size-4" aria-hidden />
              {t("catalog.reset")}
            </Button>
            <Button variant="primary" size="sm" onClick={() => setFiltersOpen(false)}>
              {lang === "id" ? `Tampilkan ${filtered.length} menu` : `Show ${filtered.length} items`}
            </Button>
          </>
        }
      >
        {filterPanel}
      </Modal>

      {/* Popup detail menu dengan aksen animasi */}
      <Modal
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        title={t("catalog.detailTitle")}
        maxWidth="max-w-lg"
        footer={
          <>
            {detailItem && (
              <Button
                variant="secondary"
                size="sm"
                aria-pressed={detailFav}
                onClick={() => toggleFavorite(detailItem.id, detailItem.name)}
              >
                <motion.span
                  key={String(detailFav)}
                  animate={reduce ? undefined : { scale: detailFav ? [1, 1.35, 1] : 1 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="grid place-items-center"
                >
                  <Heart className={cn("size-4", detailFav ? "fill-berry text-berry" : "fill-transparent")} aria-hidden />
                </motion.span>
                {detailFav ? t("menu.favRemove") : t("menu.favAdd")}
              </Button>
            )}
            <Button variant="primary" size="sm" onClick={() => setDetailOpen(false)}>
              {t("common.close")}
            </Button>
          </>
        }
      >
        {detailItem && (
          <div>
            <motion.div
              key={detailItem.id}
              initial={reduce ? false : { opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 250, damping: 21 }}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gold/40 shadow-warm-lg"
              style={{ backgroundImage: `linear-gradient(135deg, ${detailItem.tint[0]} 0%, ${detailItem.tint[1]} 100%)` }}
            >
              {detailItem.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={detailItem.image} alt={detailItem.name} className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full w-full place-items-center">
                  <Badge variant="paper">{CATEGORY_LABEL[detailItem.category][lang]}</Badge>
                </div>
              )}
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#14201C]/85 to-transparent" />
              <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                <Badge variant="gold">{CATEGORY_LABEL[detailItem.category][lang]}</Badge>
                <Badge variant="paper">{CAFFEINE_LABEL[detailItem.caffeineLevel][lang]}</Badge>
              </div>
              <p className="absolute inset-x-4 bottom-3 text-left font-display text-2xl font-semibold leading-tight text-ondark drop-shadow-sm sm:text-3xl">
                {detailItem.name}
              </p>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: reduce ? 0 : 0.1, ease: "easeOut" }}
            >
              <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                <Price value={detailItem.price} className="text-3xl text-roast" />
                <span className="pb-1 text-xs text-mocha">
                  {detailItem.calories} {t("menu.calories").toLowerCase()} · {t("menu.perServing")}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-mocha">{detailItem.desc[lang]}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {detailItem.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-surface-2 px-2.5 py-1 text-xs text-mocha">
                    {TAG_LABEL[tag][lang]}
                  </span>
                ))}
              </div>

              <dl className="mt-4 grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-2xl border border-goldline bg-surface-2/60 p-3.5">
                  <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-mocha">
                    {t("menu.caffeine")}
                  </dt>
                  <dd className="price-num mt-1 text-lg font-semibold text-roast">{detailItem.caffeineMg} mg</dd>
                  <dd className="text-xs text-mocha">{CAFFEINE_LABEL[detailItem.caffeineLevel][lang]}</dd>
                </div>
                <div
                  className={cn(
                    "rounded-2xl border p-3.5",
                    detailItem.allergens.length ? "border-caramel/40 bg-caramel/10" : "border-matcha/35 bg-matcha/10"
                  )}
                >
                  <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-mocha">
                    {t("menu.contains")}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold leading-snug text-roast">
                    {detailItem.allergens.length
                      ? detailItem.allergens.map((a) => ALLERGEN_LABEL[a][lang]).join(", ")
                      : t("menu.noAllergen")}
                  </dd>
                </div>
              </dl>

              <p className="mt-3 rounded-2xl bg-surface-2/60 px-4 py-2.5 text-xs leading-relaxed text-mocha">
                {t("catalog.detailNote")}
              </p>
            </motion.div>
          </div>
        )}
      </Modal>
    </div>
  );
}
