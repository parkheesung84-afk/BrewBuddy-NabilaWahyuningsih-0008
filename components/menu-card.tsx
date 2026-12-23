"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  CakeSlice,
  Coffee,
  Cookie,
  Croissant,
  CupSoda,
  Eye,
  Heart,
  Leaf,
  Sandwich,
  type LucideIcon,
} from "lucide-react";
import { Badge, Price } from "@/components/ui";
import { useLang, useStore } from "@/components/providers";
import {
  ALLERGEN_LABEL,
  CAFFEINE_LABEL,
  CATEGORY_LABEL,
  TAG_LABEL,
  type MenuIcon,
  type MenuItem,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const ICONS: Record<MenuIcon, LucideIcon> = {
  coffee: Coffee,
  cup: CupSoda,
  leaf: Leaf,
  croissant: Croissant,
  cake: CakeSlice,
  cookie: Cookie,
  sandwich: Sandwich,
  tea: CupSoda,
};

export function MenuCard({
  item,
  className,
  onOpen,
}: {
  item: MenuItem;
  className?: string;
  /** Bila diisi (mis. di halaman Katalog), kartu bisa membuka popup detail menu. */
  onOpen?: (item: MenuItem) => void;
}) {
  const { lang, t } = useLang();
  const { isFavorite, toggleFavorite } = useStore();
  const reduce = useReducedMotion();
  const fav = isFavorite(item.id);
  const Icon = ICONS[item.icon];

  return (
    <motion.article
      layout
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={cn(
        "card-warm group flex h-full flex-col overflow-hidden rounded-3xl transition-shadow duration-300 hover:shadow-warm-lg",
        className
      )}
    >
      {/* Foto menu dari katalog starbucks.co.id (tersimpan lokal di public/menu/).
          Bila foto belum tersedia, tampil placeholder gradien hangat + ikon. */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{ backgroundImage: `linear-gradient(135deg, ${item.tint[0]} 0%, ${item.tint[1]} 100%)` }}
      >
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <>
            <div aria-hidden className="absolute -right-8 -top-8 size-36 rounded-full bg-white/25" />
            <div aria-hidden className="absolute -bottom-12 -left-6 size-32 rounded-full bg-white/15" />
            <div className="absolute inset-0 grid place-items-center">
              <Icon
                aria-hidden
                strokeWidth={1.25}
                className="size-16 text-[#2B2118]/80 drop-shadow-sm transition-transform duration-500 ease-out group-hover:scale-110 sm:size-20"
              />
            </div>
          </>
        )}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#2B2118]/20 to-transparent" />

        {onOpen && (
          <button
            type="button"
            onClick={() => onOpen(item)}
            aria-label={`${t("catalog.viewDetail")}: ${item.name}`}
            className="absolute inset-0 z-[1] cursor-pointer rounded-t-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
          />
        )}

        <button
          type="button"
          onClick={() => toggleFavorite(item.id, item.name)}
          aria-pressed={fav}
          aria-label={`${fav ? t("menu.favRemove") : t("menu.favAdd")}: ${item.name}`}
          className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full border border-white/60 bg-[#FFFDF9]/90 text-[#2B2118] shadow-warm backdrop-blur transition-colors hover:bg-white active:scale-95"
        >
          <motion.span
            key={String(fav)}
            animate={reduce ? undefined : { scale: fav ? [1, 1.35, 1] : 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="grid place-items-center"
          >
            <Heart
              aria-hidden
              className={cn("size-5 transition-colors", fav ? "fill-berry text-berry" : "fill-transparent")}
            />
          </motion.span>
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-brew dark:text-mist">
            {CATEGORY_LABEL[item.category][lang]}
          </span>
          <Badge variant={item.caffeineLevel === "bebas" ? "success" : item.caffeineLevel === "tinggi" ? "warning" : "neutral"}>
            {item.caffeineMg} mg
          </Badge>
        </div>

        <h3 className="mt-1.5 font-display text-[1.35rem] font-semibold leading-snug text-roast">{item.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-mocha">{item.desc[lang]}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="rounded-full bg-surface-2 px-2.5 py-1 text-xs text-mocha">
              {TAG_LABEL[tag][lang]}
            </span>
          ))}
        </div>

        {onOpen && (
          <button
            type="button"
            onClick={() => onOpen(item)}
            className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-goldline bg-surface px-3 py-1.5 text-xs font-semibold text-brew transition-all hover:-translate-y-0.5 hover:border-gold/60 hover:bg-gold/10 active:scale-[0.97] dark:text-mist"
          >
            <Eye className="size-3.5" aria-hidden />
            {t("catalog.viewDetail")}
          </button>
        )}

        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between gap-3 border-t border-goldline pt-3">
            <Price value={item.price} className="text-xl text-roast" />
            <span className="pb-0.5 text-xs text-mocha">
              {item.calories} {t("menu.calories").toLowerCase()} · {CAFFEINE_LABEL[item.caffeineLevel][lang]}
            </span>
          </div>
          <p className="mt-1.5 text-[0.6875rem] leading-snug text-mocha">
            {item.allergens.length
              ? `${t("menu.contains")}: ${item.allergens.map((a) => ALLERGEN_LABEL[a][lang]).join(", ")}`
              : t("menu.noAllergen")}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
