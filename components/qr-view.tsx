"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import {
  ArrowRight,
  Camera,
  Check,
  Copy,
  Download,
  ExternalLink,
  Printer,
  QrCode as QrIcon,
  ShieldCheck,
  Smartphone,
  Wifi,
} from "lucide-react";
import { Badge, Button, Skeleton, buttonClass } from "@/components/ui";
import { Wordmark } from "@/components/wordmark";
import { useLang, useToast } from "@/components/providers";
import { LOCAL_SITE_URL, PUBLIC_SITE_URL } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type Mode = "lan" | "local";

export function QrView() {
  const { t, lang } = useLang();
  const { toast } = useToast();
  const [mode, setMode] = useState<Mode>("lan");
  const [origin, setOrigin] = useState(LOCAL_SITE_URL);
  const [qr, setQr] = useState<string | null>(null);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  // Scan QR → halaman data pelanggan (Nama & No telepon) agar tercatat di Log & Evaluasi
  const target = mode === "lan" ? `${PUBLIC_SITE_URL}/pelanggan` : `${origin}/pelanggan`;

  useEffect(() => {
    let cancelled = false;
    setQr(null);
    QRCode.toDataURL(target, {
      width: 720,
      margin: 2,
      errorCorrectionLevel: "M",
      color: { dark: "#1E3932", light: "#FFFDF9" },
    })
      .then((url) => {
        if (!cancelled) setQr(url);
      })
      .catch(() => {
        if (!cancelled) setQr(null);
      });
    return () => {
      cancelled = true;
    };
  }, [target]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(target);
      toast(t("qr.copied"), "success");
    } catch {
      toast(target, "info");
    }
  };

  const steps = [t("qr.step1"), t("qr.step2"), t("qr.step3")];

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brew dark:text-mist">{t("qr.overline")}</p>
          <h1 className="mt-1 font-display text-4xl font-bold text-roast sm:text-5xl">{t("qr.title")}</h1>
          <p className="mt-2 text-mocha">{t("qr.subtitle")}</p>
        </div>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[430px_minmax(0,1fr)]">
          {/* Kartu QR */}
          <section aria-label={t("qr.cardTitle")} className="card-warm relative overflow-hidden rounded-[2rem] p-6 text-center sm:p-7">
            <div aria-hidden className="pointer-events-none absolute -right-14 -top-14 size-40 rounded-full border border-gold/30" />
            <div aria-hidden className="pointer-events-none absolute -bottom-16 -left-14 size-44 rounded-full bg-gold/10 blur-2xl" />

            <div className="relative flex justify-center">
              <Wordmark />
            </div>

            <h2 className="relative mt-5 font-display text-2xl text-roast">{t("qr.cardTitle")}</h2>
            <p className="relative mt-1 text-sm text-mocha">{t("qr.cardHint")}</p>

            {/* Bingkai QR */}
            <div className="relative mx-auto mt-5 w-fit rounded-[1.75rem] border border-gold/40 bg-[#FFFDF9] p-4 shadow-warm">
              {qr ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qr}
                  alt={`${t("qr.qrAlt")} (${target})`}
                  width={280}
                  height={280}
                  className="block size-[240px] sm:size-[272px]"
                />
              ) : (
                <div className="grid size-[240px] place-items-center sm:size-[272px]" aria-busy="true">
                  <div className="flex flex-col items-center gap-3 text-mocha">
                    <QrIcon className="size-10 animate-pulse text-gold" aria-hidden />
                    <Skeleton className="h-3 w-32" />
                    <span className="text-xs">{t("qr.generating")}</span>
                  </div>
                </div>
              )}
              <span aria-hidden className="absolute -left-2 -top-2 size-5 rounded-tl-xl border-l-2 border-t-2 border-gold" />
              <span aria-hidden className="absolute -right-2 -top-2 size-5 rounded-tr-xl border-r-2 border-t-2 border-gold" />
              <span aria-hidden className="absolute -bottom-2 -left-2 size-5 rounded-bl-xl border-b-2 border-l-2 border-gold" />
              <span aria-hidden className="absolute -bottom-2 -right-2 size-5 rounded-br-xl border-b-2 border-r-2 border-gold" />
            </div>

            {/* Target URL */}
            <div className="relative mt-5 flex flex-wrap justify-center gap-2" role="group" aria-label={t("qr.statusTitle")}>
              {(
                [
                  { id: "lan" as Mode, label: t("qr.targetLan"), icon: Smartphone },
                  { id: "local" as Mode, label: t("qr.targetLocal"), icon: Wifi },
                ]
              ).map((opt) => {
                const active = mode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setMode(opt.id)}
                    className={cn(
                      "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all active:scale-[0.97]",
                      active
                        ? "border-brew bg-brew text-white dark:border-mist dark:bg-mist/20 dark:text-ondark"
                        : "border-goldline bg-surface text-mocha hover:border-gold/60"
                    )}
                  >
                    <opt.icon className="size-3.5" aria-hidden />
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <p className="relative mt-3 break-all rounded-2xl border border-goldline bg-surface-2/60 px-4 py-2.5 font-mono text-sm font-semibold text-roast">
              {target}
            </p>
            <p className="relative mt-2 text-xs text-mocha">
              {mode === "lan" ? t("qr.lanNote") : t("qr.localNote")}
            </p>

            {/* Aksi */}
            <div className="no-print relative mt-5 flex flex-wrap justify-center gap-2">
              <Link href="/scan" className={buttonClass("primary", "md")}>
                <Camera className="size-4" aria-hidden />
                {t("qr.openScanner")}
              </Link>
              <Button variant="secondary" size="md" onClick={copyLink}>
                <Copy className="size-4" aria-hidden />
                {t("qr.copy")}
              </Button>
              <a
                href={qr ?? "#"}
                download="brewbuddy-qr.png"
                aria-disabled={!qr}
                className={buttonClass("outline", "md", !qr ? "pointer-events-none opacity-50" : "")}
              >
                <Download className="size-4" aria-hidden />
                {t("qr.download")}
              </a>
              <Button variant="ghost" size="md" onClick={() => window.print()}>
                <Printer className="size-4" aria-hidden />
                {t("qr.print")}
              </Button>
            </div>
          </section>

          {/* Panduan */}
          <div className="space-y-5">
            <section className="card-warm rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-forest text-gold">
                  <Smartphone className="size-5" aria-hidden />
                </span>
                <div>
                  <h2 className="font-display text-2xl text-roast">{t("qr.stepsTitle")}</h2>
                  <p className="text-sm text-mocha">{lang === "id" ? "Tiga langkah singkat." : "Three quick steps."}</p>
                </div>
              </div>
              <ol className="mt-5 space-y-3">
                {steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 rounded-2xl border border-goldline bg-surface-2/50 p-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold font-display text-base font-bold text-[#2B2118]" aria-hidden>
                      {i + 1}
                    </span>
                    <p className="pt-0.5 text-sm leading-relaxed text-roast">{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="card-warm rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-matcha/20 text-matcha-strong dark:text-matcha">
                  <ShieldCheck className="size-5" aria-hidden />
                </span>
                <div>
                  <h2 className="font-display text-2xl text-roast">{t("qr.statusTitle")}</h2>
                  <p className="text-sm text-mocha">{mode === "lan" ? t("qr.lanNote") : t("qr.localNote")}</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[t("qr.statusServer"), t("qr.statusSameWifi"), "BrewBuddy · 0.0.0.0:3000"].map((line) => (
                  <li key={line} className="flex items-center gap-2.5 text-roast">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-matcha/20 text-matcha-strong dark:text-matcha">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
              <a
                href={target}
                target="_blank"
                rel="noreferrer"
                className={buttonClass("secondary", "sm", "no-print mt-4")}
              >
                <ExternalLink className="size-4" aria-hidden />
                {t("qr.openSite")}
                <ArrowRight className="size-4" aria-hidden />
              </a>
            </section>

            <section className="rounded-3xl border border-gold/35 bg-gold/10 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <Camera className="mt-0.5 size-5 shrink-0 text-brew dark:text-mist" aria-hidden />
                <div>
                  <h2 className="font-display text-xl text-roast">{t("scan.overline")}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-roast/90">{t("qr.scannerNote")}</p>
                  <Link href="/scan" className={buttonClass("primary", "sm", "no-print mt-3")}>
                    <Camera className="size-4" aria-hidden />
                    {t("qr.openScanner")}
                  </Link>
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-dashed border-caramel/50 bg-caramel/10 p-5 sm:p-6">
              <Badge variant="warning" className="mb-2">
                {t("qr.troubleTitle")}
              </Badge>
              <p className="text-sm leading-relaxed text-roast/90">{t("qr.trouble")}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
