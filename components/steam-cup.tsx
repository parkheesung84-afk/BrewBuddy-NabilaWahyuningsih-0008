"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Badge, Price } from "@/components/ui";
import { useLang } from "@/components/providers";
import { getMenuById } from "@/lib/mock-data";

/**
 * Visual hero beranda: kolase foto menu asli dari katalog (public/menu/…),
 * bukan ilustrasi. Komponen tetap bernama SteamCup agar impor lama tidak berubah.
 */
export function SteamCup() {
  const reduce = useReducedMotion();
  const { t, lang } = useLang();

  const main = getMenuById("caramel-macchiato");
  const others = [getMenuById("java-chip-frappuccino"), getMenuById("butter-croissant")];
  if (!main || others.some((item) => !item)) return null;

  const overline = lang === "id" ? "Paling dicari" : "Most wanted";
  const favLabel = lang === "id" ? "Menu favorit" : "Customer favourite";

  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      {/* Ornamen dekoratif */}
      <div aria-hidden className="absolute inset-[2%] rounded-[2.75rem] border border-dashed border-gold/35" />
      <div aria-hidden className="absolute inset-[16%] rounded-full bg-gold/10 blur-2xl" />

      <div className="relative z-10">
        {/* Kartu foto utama */}
        <motion.figure
          initial={reduce ? false : { opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="card-warm overflow-hidden rounded-[2.25rem] p-2.5 shadow-warm sm:p-3"
        >
          <div
            className="relative overflow-hidden rounded-[1.75rem]"
            style={{ backgroundImage: `linear-gradient(135deg, ${main.tint[0]} 0%, ${main.tint[1]} 100%)` }}
          >
            {main.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={main.image}
                alt={main.name}
                loading="eager"
                decoding="async"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            )}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14201C]/85 via-[#14201C]/15 to-transparent" />

            <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
              <Badge variant="paper">{favLabel}</Badge>
              <span className="rounded-full bg-[#FFFDF9] px-3 py-1.5 text-sm font-semibold text-[#2B2118] shadow-warm">
                <Price value={main.price} />
              </span>
            </div>

            <figcaption className="absolute inset-x-4 bottom-4 text-ondark">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-gold">{overline}</p>
              <p className="font-display text-2xl font-semibold leading-tight drop-shadow-sm sm:text-3xl">
                {main.name}
              </p>
            </figcaption>
          </div>
        </motion.figure>

        {/* Dua kartu menu pendamping */}
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {others.map((item, i) =>
            item ? (
              <motion.div
                key={item.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 + i * 0.1, ease: "easeOut" }}
                whileHover={reduce ? undefined : { y: -3 }}
                className="card-warm flex items-center gap-2.5 rounded-2xl p-2.5 shadow-warm"
              >
                {item.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="size-12 shrink-0 rounded-xl object-cover"
                  />
                )}
                <div className="min-w-0">
                  <p className="line-clamp-2 text-xs font-semibold leading-snug text-roast">{item.name}</p>
                  <Price value={item.price} className="mt-0.5 block text-xs text-mocha" />
                </div>
              </motion.div>
            ) : null
          )}
        </div>

        {/* Kartu catatan rekomendasi */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: "easeOut" }}
          className="card-warm relative z-20 mt-3 rounded-2xl p-4 shadow-warm"
        >
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-brew dark:text-mist">
            {t("home.noteTitle")}
          </p>
          <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-roast">{t("home.noteText")}</p>
          <p className="mt-2 text-[0.6875rem] text-mocha">{t("home.noteFooter")}</p>
        </motion.div>
      </div>
    </div>
  );
}
