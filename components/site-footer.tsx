"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/wordmark";
import { Grain } from "@/components/ui";
import { useLang } from "@/components/providers";

export function SiteFooter() {
  const { t } = useLang();

  const explore = [
    { label: t("nav.home"), href: "/beranda" },
    { label: t("nav.chat"), href: "/chat" },
    { label: t("nav.catalog"), href: "/katalog" },
    { label: t("nav.preferences"), href: "/preferensi" },
    { label: t("nav.favorites"), href: "/favorit" },
  ];
  const admin = [
    { label: t("admin.navDashboard"), href: "/admin" },
    { label: t("admin.navMenu"), href: "/admin/menu" },
    { label: t("admin.navFaq"), href: "/admin/faq" },
    { label: t("admin.navLog"), href: "/admin/log-evaluasi" },
  ];

  return (
    <footer className="relative overflow-hidden bg-forest text-ondark">
      <Grain />
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full border border-gold/20" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full border border-gold/15" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1fr]">
          <div>
            <Wordmark light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ondark/75">{t("footer.tagline")}</p>
          </div>

          <FooterCol title={t("footer.col1")}>
            {explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title={t("footer.col2")}>
            {admin.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title={t("footer.col3")}>
            <li>
              <Link href="/chat" className="inline-flex items-center gap-1 transition-colors hover:text-gold">
                {t("footer.faq")}
                <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            </li>
            <li>
              <Link href="/qr" className="inline-flex items-center gap-1 text-gold transition-colors hover:text-ondark">
                {t("qr.footerLink")}
                <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            </li>
            {[t("footer.guide"), t("footer.privacy"), t("footer.terms"), t("footer.contact")].map((label) => (
              <li key={label}>
                <span className="cursor-default text-ondark/55" title={t("common.placeholder")}>
                  {label}
                </span>
              </li>
            ))}
          </FooterCol>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-gold/20 pt-6 text-xs text-ondark/65 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("footer.rights")}</p>
          <p className="flex items-center gap-2">
            <span>ID · EN</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">{title}</h2>
      <span aria-hidden className="mt-3 block h-px w-8 bg-gold/50" />
      <ul className="mt-4 space-y-2.5 text-sm text-ondark/80">{children}</ul>
    </div>
  );
}
