"use client";

import { Languages, Moon, Sun } from "lucide-react";
import { useLang, useTheme } from "@/components/providers";
import { cn } from "@/lib/utils";

const btn =
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-goldline bg-surface/70 px-3 text-sm font-semibold text-roast backdrop-blur transition-colors hover:border-gold/60 hover:bg-surface active:scale-[0.97]";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLang();
  return (
    <button type="button" onClick={toggleTheme} aria-label={t("nav.theme")} title={t("nav.theme")} className={cn(btn, "w-10 px-0", className)}>
      {theme === "dark" ? <Sun className="size-[18px]" aria-hidden /> : <Moon className="size-[18px]" aria-hidden />}
    </button>
  );
}

export function LangToggle({ className }: { className?: string }) {
  const { lang, toggleLang, t } = useLang();
  return (
    <button type="button" onClick={toggleLang} aria-label={t("nav.lang")} title={t("nav.lang")} className={cn(btn, className)}>
      <Languages className="size-[18px]" aria-hidden />
      <span className="price-num">{t("nav.langShort")}</span>
    </button>
  );
}
