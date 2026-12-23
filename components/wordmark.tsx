"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

/** Wordmark kustom BrewBuddy: ikon cangkir garis + serif. Bukan logo resmi Starbucks. */
export function Wordmark({
  className,
  onNavigate,
  light = false,
  href = "/",
  ariaLabel = "BrewBuddy — Beranda",
}: {
  className?: string;
  onNavigate?: () => void;
  light?: boolean;
  /** Tujuan klik logo (default: beranda "/"). Header pelanggan memakai "/pelanggan". */
  href?: string;
  ariaLabel?: string;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn("group inline-flex items-center gap-2.5 rounded-full", className)}
      aria-label={ariaLabel}
    >
      <span
        aria-hidden
        className="relative grid size-9 shrink-0 place-items-center rounded-[0.8rem] bg-forest text-gold shadow-warm ring-1 ring-gold/50 transition-transform duration-300 group-hover:-rotate-3 sm:size-10 sm:rounded-[0.9rem]"
      >
        <svg viewBox="0 0 32 32" className="size-6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8.5 14.5h13v5.2a4.8 4.8 0 0 1-4.8 4.8h-3.4a4.8 4.8 0 0 1-4.8-4.8v-5.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M21.5 16h1.6a2.6 2.6 0 0 1 0 5.2h-2.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M6.5 26.5h17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 11.2c-1.1-1.4.9-2 .1-3.5M16 11.2c-1.1-1.4.9-2 .1-3.5M20 11.2c-1.1-1.4.9-2 .1-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
        </svg>
      </span>
      <span className={cn("font-display text-[1.4rem] font-bold leading-none tracking-tight sm:text-[1.55rem]", light ? "text-ondark" : "text-roast")}>
        BrewBuddy<span className="text-gold">.</span>
      </span>
    </Link>
  );
}
