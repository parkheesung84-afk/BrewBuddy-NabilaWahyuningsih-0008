"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, MessageCircle, Trash2 } from "lucide-react";
import { Badge, Button, EmptyState, buttonClass } from "@/components/ui";
import { MenuCard } from "@/components/menu-card";
import { useLang, useStore } from "@/components/providers";
import { MENU_ITEMS } from "@/lib/mock-data";
import { cn, formatDate } from "@/lib/utils";

type Tab = "favorites" | "history";

export function FavoritesView() {
  const { t, lang } = useLang();
  const router = useRouter();
  const { favorites, sessions, setActiveId, deleteSession, hydrated } = useStore();
  const [tab, setTab] = useState<Tab>("favorites");

  const favItems = MENU_ITEMS.filter((m) => favorites.includes(m.id));

  const continueSession = (id: string) => {
    setActiveId(id);
    router.push("/chat");
  };

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brew dark:text-mist">{t("fav.overline")}</p>
          <h1 className="mt-1 font-display text-4xl font-bold text-roast sm:text-5xl">{t("fav.title")}</h1>
          <p className="mt-2 text-mocha">{t("fav.subtitle")}</p>
        </div>

        {/* Tabs */}
        <div role="tablist" aria-label={t("fav.title")} className="mt-7 inline-flex rounded-full border border-goldline bg-surface p-1.5 shadow-warm">
          {(
            [
              { id: "favorites" as Tab, label: t("fav.tabFav"), count: favorites.length, icon: Heart },
              { id: "history" as Tab, label: t("fav.tabHistory"), count: sessions.length, icon: MessageCircle },
            ]
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={active}
                aria-controls={`panel-${item.id}`}
                onClick={() => setTab(item.id)}
                className={cn(
                  "relative inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors sm:px-5",
                  active ? "text-white dark:text-ondark" : "text-mocha hover:text-roast"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="fav-tab-pill"
                    className="absolute inset-0 rounded-full bg-brew shadow-warm dark:bg-mist/25"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <item.icon className="relative size-4" aria-hidden />
                <span className="relative">{item.label}</span>
                <span className={cn("price-num relative rounded-full px-1.5 py-0.5 text-[0.6875rem]", active ? "bg-white/20" : "bg-surface-2")}>
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-7">
          <AnimatePresence mode="wait" initial={false}>
            {tab === "favorites" ? (
              <motion.div
                key="favorites"
                id="panel-favorites"
                role="tabpanel"
                aria-labelledby="tab-favorites"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {!hydrated ? null : favItems.length === 0 ? (
                  <EmptyState
                    title={t("fav.emptyTitle")}
                    description={t("fav.emptyDesc")}
                    action={
                      <Link href="/katalog" className={buttonClass("primary", "md")}>
                        {t("fav.emptyCta")}
                        <ArrowRight className="size-4" aria-hidden />
                      </Link>
                    }
                  />
                ) : (
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {favItems.map((item) => (
                      <MenuCard key={item.id} item={item} className="h-full" />
                    ))}
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="history"
                id="panel-history"
                role="tabpanel"
                aria-labelledby="tab-history"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {!hydrated ? null : sessions.length === 0 ? (
                  <EmptyState
                    title={t("fav.emptyHistoryTitle")}
                    description={t("fav.emptyHistoryDesc")}
                    action={
                      <Link href="/chat" className={buttonClass("primary", "md")}>
                        <MessageCircle className="size-4" aria-hidden />
                        {t("fav.emptyHistoryCta")}
                      </Link>
                    }
                  />
                ) : (
                  <ul className="space-y-3">
                    {sessions.map((s) => {
                      const lastBot = [...s.messages].reverse().find((m) => m.role === "bot" && m.intent !== "sapaan");
                      const firstUser = s.messages.find((m) => m.role === "user");
                      return (
                        <li key={s.id} className="card-warm flex flex-col gap-4 rounded-3xl p-5 sm:flex-row sm:items-center">
                          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-forest text-gold">
                            <MessageCircle className="size-5" aria-hidden />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h2 className="font-display text-xl leading-snug text-roast">{s.title}</h2>
                            </div>
                            <p className="mt-0.5 text-xs text-mocha">
                              {formatDate(s.updatedAt, lang)} · {s.messages.length} {t("chat.msgCount")}
                            </p>
                            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-mocha">
                              {firstUser?.content}
                              {lastBot ? ` → ${lastBot.content.split("\n")[0]}` : ""}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <Button variant="primary" size="sm" onClick={() => continueSession(s.id)} aria-label={`${t("fav.continueLabel")}: ${s.title}`}>
                              {t("common.continue")}
                              <ArrowRight className="size-4" aria-hidden />
                            </Button>
                            <button
                              type="button"
                              onClick={() => deleteSession(s.id)}
                              aria-label={`${t("fav.deleteLabel")}: ${s.title}`}
                              className="grid size-11 place-items-center rounded-full border border-goldline text-mocha transition-colors hover:border-berry/50 hover:bg-berry/10 hover:text-berry-soft"
                            >
                              <Trash2 className="size-4" aria-hidden />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
