"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import jsQR from "jsqr";
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  CameraOff,
  CheckCircle2,
  ExternalLink,
  Info,
  Loader2,
  QrCode as QrIcon,
  RefreshCw,
  ScanLine,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { Button, buttonClass } from "@/components/ui";
import { useLang } from "@/components/providers";
import { isLocalBrewBuddyUrl, normalizeScannedUrl } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type Status = "idle" | "requesting" | "scanning" | "success" | "error";

export function ScanView() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();

  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [opening, setOpening] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef(0);

  const stopCamera = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  // Bersihkan kamera saat halaman ditinggalkan
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const handleDetected = useCallback(
    (raw: string) => {
      stopCamera();
      const url = normalizeScannedUrl(raw);
      if (!url) {
        setStatus("error");
        setError(t("scan.invalid"));
        return;
      }
      setError(null);
      setResult(url);
      setStatus("success");
      if (isLocalBrewBuddyUrl(url)) {
        setOpening(true);
        // Beri waktu sejenak agar pengguna melihat status berhasil sebelum diarahkan
        window.setTimeout(() => {
          window.location.href = url;
        }, 1200);
      } else {
        setOpening(false);
      }
    },
    [stopCamera, t]
  );

  const tick = useCallback(
    (now: number) => {
      rafRef.current = requestAnimationFrame(tick);
      // Batasi pemindaian ~8 frame/detik agar hemat CPU
      if (now - lastTickRef.current < 120) return;
      lastTickRef.current = now;

      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas || video.readyState < 2 || !video.videoWidth) return;

      const width = 480;
      const height = Math.max(1, Math.round((video.videoHeight / video.videoWidth) * width));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(video, 0, 0, width, height);
      try {
        const image = ctx.getImageData(0, 0, width, height);
        const code = jsQR(image.data, width, height, { inversionAttempts: "attemptBoth" });
        if (code?.data) handleDetected(code.data);
      } catch {
        /* frame belum siap; lanjut ke frame berikutnya */
      }
    },
    [handleDetected]
  );

  const start = useCallback(async () => {
    setError(null);
    setResult(null);
    setOpening(false);

    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setStatus("error");
      setError(t("scan.insecure"));
      return;
    }

    setStatus("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });
      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      video.srcObject = stream;
      await video.play();
      setStatus("scanning");
      lastTickRef.current = 0;
      rafRef.current = requestAnimationFrame(tick);
    } catch (err) {
      const name = err instanceof DOMException ? err.name : "";
      let key = "scan.genericError";
      if (name === "NotAllowedError" || name === "SecurityError") key = "scan.denied";
      else if (name === "NotFoundError" || name === "OverconstrainedError") key = "scan.noCamera";
      else if (name === "NotReadableError" || name === "AbortError") key = "scan.busy";
      setStatus("error");
      setError(t(key));
    }
  }, [t, tick]);

  const manualStop = () => {
    stopCamera();
    setStatus("idle");
  };

  const scanning = status === "scanning";
  const requesting = status === "requesting";
  const showVideo = requesting || scanning || status === "success";
  const showPlaceholder = status === "idle" || status === "error";

  const statusText = requesting
    ? t("scan.requesting")
    : scanning
      ? t("scan.scanning")
      : status === "success"
        ? t("scan.success")
        : error
          ? error
          : t("scan.allowHint");

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brew dark:text-mist">{t("scan.overline")}</p>
            <h1 className="mt-1 font-display text-4xl font-bold text-roast sm:text-5xl">{t("scan.title")}</h1>
            <p className="mt-2 text-mocha">{t("scan.subtitle")}</p>
          </div>
          <Link href="/qr" className={buttonClass("secondary", "md", "shrink-0")}>
            <ArrowLeft className="size-4" aria-hidden />
            {t("scan.backToQr")}
          </Link>
        </div>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Kartu scanner */}
          <section aria-label={t("scan.overline")} className="card-warm overflow-hidden rounded-[2rem]">
            {/* Pratinjau kamera */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest sm:aspect-[16/10]">
              <video
                ref={videoRef}
                muted
                playsInline
                autoPlay
                aria-label={t("scan.previewLabel")}
                className={cn(
                  "h-full w-full object-cover transition-opacity duration-300",
                  showVideo ? "opacity-100" : "pointer-events-none opacity-0"
                )}
              />
              <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

              {/* Placeholder saat idle / error */}
              {showPlaceholder && (
                <div className="absolute inset-0 grid place-items-center p-6 text-center text-ondark">
                  <div>
                    <span className="mx-auto grid size-20 place-items-center rounded-full border border-dashed border-gold/50 bg-gold/10 text-gold">
                      <QrIcon className="size-9" strokeWidth={1.5} aria-hidden />
                    </span>
                    <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-ondark/80">{t("scan.idleText")}</p>
                  </div>
                </div>
              )}

              {/* Overlay saat meminta izin */}
              {requesting && (
                <div className="absolute inset-0 grid place-items-center bg-forest/70 text-center text-ondark backdrop-blur-[2px]">
                  <div>
                    <Loader2 className="mx-auto size-9 animate-spin text-gold" aria-hidden />
                    <p className="mt-3 text-sm font-medium">{t("scan.requesting")}</p>
                  </div>
                </div>
              )}

              {/* Bingkai bidik + garis scan */}
              {scanning && (
                <div aria-hidden className="pointer-events-none absolute inset-0">
                  <div className="absolute inset-0 bg-forest/20" />
                  <div className="absolute left-1/2 top-1/2 size-[62%] max-w-[340px] -translate-x-1/2 -translate-y-1/2 sm:size-[58%]">
                    <span className="absolute left-0 top-0 size-8 rounded-tl-2xl border-l-4 border-t-4 border-gold" />
                    <span className="absolute right-0 top-0 size-8 rounded-tr-2xl border-r-4 border-t-4 border-gold" />
                    <span className="absolute bottom-0 left-0 size-8 rounded-bl-2xl border-b-4 border-l-4 border-gold" />
                    <span className="absolute bottom-0 right-0 size-8 rounded-br-2xl border-b-4 border-r-4 border-gold" />
                    {reduce ? (
                      <span className="absolute inset-x-2 top-1/2 h-0.5 bg-gold/80" />
                    ) : (
                      <motion.span
                        className="absolute inset-x-2 h-0.5 rounded-full bg-gold shadow-[0_0_16px_2px_rgba(201,162,94,0.8)]"
                        initial={{ top: "6%" }}
                        animate={{ top: ["6%", "92%", "6%"] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                      />
                    )}
                  </div>
                </div>
              )}

              {/* Overlay berhasil */}
              {status === "success" && result && (
                <div className="absolute inset-0 grid place-items-center bg-forest/80 p-6 text-center text-ondark backdrop-blur-sm">
                  <div className="max-w-md">
                    <span className="mx-auto grid size-16 place-items-center rounded-full bg-matcha text-[#14201C]">
                      <CheckCircle2 className="size-8" aria-hidden />
                    </span>
                    <p className="mt-3 font-display text-2xl text-ondark">{t("scan.success")}</p>
                    <p className="mt-1 break-all text-sm text-ondark/80">{result}</p>
                    {opening && (
                      <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-gold">
                        <Loader2 className="size-4 animate-spin" aria-hidden />
                        {t("scan.opening")}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Status & aksi */}
            <div className="space-y-4 p-5 sm:p-6">
              <div className="flex items-start gap-2.5" role="status" aria-live="polite">
                {status === "error" ? (
                  <AlertTriangle className="mt-0.5 size-5 shrink-0 text-caramel" aria-hidden />
                ) : status === "success" ? (
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-matcha-strong dark:text-matcha" aria-hidden />
                ) : (
                  <ScanLine className={cn("mt-0.5 size-5 shrink-0 text-brew dark:text-mist", scanning && "animate-pulse")} aria-hidden />
                )}
                <p className="text-sm font-medium leading-relaxed text-roast">{statusText}</p>
              </div>

              {error && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-caramel/40 bg-caramel/10 p-4 text-sm leading-relaxed text-roast" role="alert">
                  <ShieldAlert className="mt-0.5 size-5 shrink-0 text-caramel" aria-hidden />
                  <p>{error}</p>
                </div>
              )}

              {status === "success" && result && (
                <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-goldline bg-surface-2/60 p-4">
                  <span className="w-full text-xs font-semibold uppercase tracking-[0.12em] text-mocha">{t("scan.resultLabel")}</span>
                  <p className="min-w-0 flex-1 break-all font-mono text-sm font-semibold text-roast">{result}</p>
                  {!opening && (
                    <a href={result} className={buttonClass("primary", "sm")}>
                      <ExternalLink className="size-4" aria-hidden />
                      {t("scan.openLink")}
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-2.5">
                {(scanning || requesting) && (
                  <Button variant="secondary" size="md" onClick={manualStop}>
                    <CameraOff className="size-4" aria-hidden />
                    {t("scan.stop")}
                  </Button>
                )}
                {status === "idle" && (
                  <Button variant="primary" size="lg" onClick={start}>
                    <Camera className="size-5" aria-hidden />
                    {t("scan.start")}
                  </Button>
                )}
                {(status === "error" || status === "success") && (
                  <>
                    <Button variant="primary" size="lg" onClick={start}>
                      <RefreshCw className="size-5" aria-hidden />
                      {t("scan.retry")}
                    </Button>
                    <Link href="/qr" className={buttonClass("secondary", "lg")}>
                      <QrIcon className="size-4" aria-hidden />
                      {t("scan.backToQr")}
                    </Link>
                  </>
                )}
              </div>
            </div>
          </section>

          {/* Kolom tips */}
          <aside className="space-y-5">
            <section className="card-warm rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-forest text-gold">
                  <ShieldAlert className="size-5" aria-hidden />
                </span>
                <div>
                  <h2 className="font-display text-2xl text-roast">{t("scan.tipsTitle")}</h2>
                  <p className="text-sm text-mocha">{lang === "id" ? "Supaya kamera langsung aktif." : "So the camera starts smoothly."}</p>
                </div>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-roast">
                {[t("scan.tips1"), t("scan.tips2"), t("scan.tips3"), t("scan.tips4")].map((tip, i) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gold/20 text-xs font-bold text-roast" aria-hidden>
                      {i + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-gold/35 bg-gold/10 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 size-5 shrink-0 text-brew dark:text-mist" aria-hidden />
                <p className="text-sm leading-relaxed text-roast/90">{t("scan.secureNote")}</p>
              </div>
            </section>

            <section className="rounded-3xl border border-dashed border-goldline p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-roast">
                <Sparkles className="size-4 text-gold" aria-hidden />
                BrewBuddy · {t("qr.overline")}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-mocha">{t("qr.subtitle")}</p>
              <Link href="/qr" className={buttonClass("secondary", "sm", "mt-4")}>
                <QrIcon className="size-4" aria-hidden />
                {t("scan.backToQr")}
              </Link>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
