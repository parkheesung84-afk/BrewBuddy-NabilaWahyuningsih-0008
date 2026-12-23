"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Wordmark } from "@/components/wordmark";
import { LangToggle, ThemeToggle } from "@/components/theme-lang-toggles";
import { useLang } from "@/components/providers";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", key: "nav.home" },
  { href: "/chat", key: "nav.chat" },
  { href: "/katalog", key: "nav.catalog" },
  { href: "/preferensi", key: "nav.preferences" },
  { href: "/favorit", key: "nav.favorites" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-goldline bg-cream/85 backdrop-blur-xl transition-shadow duration-300",
        scrolled && "shadow-[0_8px_24px_-18px_rgb(43_33_24_/_0.45)]"
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-brew focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        {t("nav.skip")}
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo di header pelanggan → halaman awal login pelanggan */}
        <Wordmark href="/pelanggan" ariaLabel={t("nav.customerLogin")} />

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors",
                      active
                        ? "bg-brew/10 text-brew dark:bg-mist/15 dark:text-mist"
                        : "text-roast/85 hover:bg-roast/5 hover:text-roast dark:hover:bg-ondark/10"
                    )}
                  >
                    {t(item.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <LangToggle />
          </span>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t("nav.openMenu")}
            aria-expanded={open}
            className="grid size-10 place-items-center rounded-full border border-goldline bg-surface/70 text-roast lg:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      {/* Drawer mobile */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.button
              type="button"
              aria-hidden="true"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 cursor-default bg-[var(--c-overlay)] backdrop-blur-[2px]"
              tabIndex={-1}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto border-l border-goldline bg-cream p-6 shadow-warm-lg"
            >
              <div className="flex items-center justify-between">
                <Wordmark onNavigate={() => setOpen(false)} />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t("nav.closeMenu")}
                  className="grid size-10 place-items-center rounded-full border border-goldline bg-surface text-roast"
                >
                  <X className="size-5" aria-hidden />
                </button>
              </div>

              <nav aria-label="Navigasi seluler" className="mt-8">
                <ul className="space-y-1">
                  {NAV.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-xl transition-colors",
                            active ? "bg-brew/10 text-brew dark:bg-mist/15 dark:text-mist" : "text-roast hover:bg-roast/5 dark:hover:bg-ondark/10"
                          )}
                        >
                          {t(item.key)}
                          <span aria-hidden className="h-px w-6 bg-gold" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-auto space-y-4 pt-8">
                <div className="flex items-center gap-2">
                  <LangToggle />
                  <ThemeToggle />
                </div>
                <Link href="/admin" onClick={() => setOpen(false)} className="block text-center text-sm text-mocha underline-offset-4 hover:underline">
                  {t("footer.col2")}
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
