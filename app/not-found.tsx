"use client";

import Link from "next/link";
import { CupSoda } from "lucide-react";
import { buttonClass } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center bg-cream px-6 text-center">
      <div className="max-w-md">
        <span className="mx-auto grid size-20 place-items-center rounded-full border border-dashed border-gold/60 bg-gold/10 text-brew dark:text-mist">
          <CupSoda className="size-9" strokeWidth={1.5} aria-hidden />
        </span>
        <p className="mt-6 font-display text-6xl font-bold text-gold">404</p>
        <h1 className="mt-2 font-display text-3xl text-roast">Halaman ini tidak ada di menu</h1>
        <p className="mt-2 text-mocha">
          Mungkin tautannya salah ketik, atau halamannya sudah dipindahkan. Yuk kembali ke beranda dan pilih yang lain.
        </p>
        <Link href="/beranda" className={buttonClass("primary", "lg", "mt-6")}>
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
