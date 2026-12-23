"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpenText,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { Wordmark } from "@/components/wordmark";
import { Badge, Grain } from "@/components/ui";
import { LangToggle, ThemeToggle } from "@/components/theme-lang-toggles";
import { useLang } from "@/components/providers";
import { useAdminAuth } from "@/components/admin-auth";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", key: "admin.navDashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/menu", key: "admin.navMenu", icon: UtensilsCrossed },
  { href: "/admin/faq", key: "admin.navFaq", icon: BookOpenText },
  { href: "/admin/log-evaluasi", key: "admin.navLog", icon: ClipboardList },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLang();
  const { session, logout } = useAdminAuth();
  const [open, setOpen] = useState(false);

  const roleLabel =
    session?.role === "manager"
      ? t("adminLogin.roleManager")
      : session?.role === "cashier"
        ? t("adminLogin.roleCashier")
        : t("adminLogin.roleMarketing");
  // Kasir hanya melihat menu Kelola Menu (mengatur ketersediaan); menu admin lain disembunyikan
  const navItems = session?.role === "cashier" ? NAV.filter((item) => item.href === "/admin/menu") : NAV;
  const handleLogout = () => {
    logout();
    router.replace("/admin/login");
  };

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string, exact?: boolean) => (exact ? pathname === href : pathname.startsWith(href));
  const current = [...navItems].reverse().find((n) => isActive(n.href, n.exact)) ?? navItems[0];

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2">
        <Wordmark light onNavigate={() => setOpen(false)} />
      </div>
      <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-gold">
        {t("admin.shellTitle")}
      </p>

      <nav aria-label={t("admin.shellTitle")} className="mt-7">
        <ul className="space-y-1.5">
          {navItems.map((item) => {
            const active = isActive(item.href, item.exact);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-gold text-[#2B2118] shadow-warm"
                      : "text-ondark/80 hover:bg-ondark/10 hover:text-ondark"
                  )}
                >
                  <item.icon className="size-[18px] shrink-0" aria-hidden />
                  {t(item.key)}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto space-y-4 pt-8">
        <div className="flex items-center gap-2">
          <LangToggle className="border-gold/30 bg-ondark/10 text-ondark hover:bg-ondark/20" />
          <ThemeToggle className="border-gold/30 bg-ondark/10 text-ondark hover:bg-ondark/20" />
        </div>
        <Link
          href="/beranda"
          className="inline-flex min-h-10 items-center gap-2 text-sm text-ondark/75 transition-colors hover:text-gold"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {t("admin.backToSite")}
        </Link>
        <div className="rounded-2xl border border-gold/25 bg-black/15 p-3">
          <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-gold">
            {t("admin.loggedInAs")}
          </p>
          <p className="mt-1 truncate text-sm font-semibold text-ondark">{session?.name}</p>
          <p className="text-xs text-ondark/70">{roleLabel}</p>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-2.5 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-gold/40 px-3 text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-[#2B2118]"
          >
            <LogOut className="size-3.5" aria-hidden />
            {t("admin.logout")}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh bg-cream">
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-brew focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        {t("nav.skip")}
      </a>

      {/* Sidebar desktop */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col overflow-hidden bg-forest p-5 text-ondark lg:flex">
        <Grain />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-20 size-64 rounded-full border border-gold/20" />
        <div className="relative flex h-full flex-col">{sidebar}</div>
      </aside>

      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-goldline bg-cream/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t("nav.openMenu")}
            className="grid size-10 place-items-center rounded-full border border-goldline bg-surface text-roast lg:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </button>
          <p className="min-w-0 flex-1 truncate font-display text-lg font-semibold text-roast">{t(current.key)}</p>
          <Badge variant="dummy" className="hidden sm:inline-flex">
            {t("admin.modeDemo")}
          </Badge>
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
          </div>
        </header>

        <main id="admin-main" className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>

      {/* Drawer mobile */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[80] lg:hidden">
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
              aria-label={t("admin.shellTitle")}
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="absolute left-0 top-0 h-full w-[86%] max-w-xs overflow-hidden bg-forest p-5 text-ondark shadow-warm-lg"
            >
              <Grain />
              <div className="relative flex h-full flex-col">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t("nav.closeMenu")}
                  className="absolute right-0 top-0 z-10 grid size-10 place-items-center rounded-full border border-gold/30 bg-ondark/10 text-ondark"
                >
                  <X className="size-5" aria-hidden />
                </button>
                {sidebar}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
