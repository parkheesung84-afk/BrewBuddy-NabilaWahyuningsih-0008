"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  ShieldCheck,
  Store,
  User,
  UserCog,
} from "lucide-react";
import { Button, Field, Grain, Input } from "@/components/ui";
import { Wordmark } from "@/components/wordmark";
import { LangToggle, ThemeToggle } from "@/components/theme-lang-toggles";
import { useLang, useToast } from "@/components/providers";
import { adminLandingPath, useAdminAuth } from "@/components/admin-auth";

export function AdminLogin() {
  const { t } = useLang();
  const { toast } = useToast();
  const router = useRouter();
  const { hydrated, session, login } = useAdminAuth();

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [nameError, setNameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // Bila sudah punya sesi admin, langsung ke halaman awal sesuai peran
  useEffect(() => {
    if (hydrated && session) router.replace(adminLandingPath(session.role));
  }, [hydrated, session, router]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setNameError("");
    setPasswordError("");

    const result = login(name, password);
    if (result.ok) {
      toast(t("adminLogin.success"), "success");
      router.replace(adminLandingPath(result.role));
      return;
    }
    if (result.error === "name") setNameError(t("adminLogin.errorName"));
    else if (result.error === "password") setPasswordError(t("adminLogin.errorPassword"));
    else setPasswordError(t("adminLogin.errorInvalid"));
  };

  if (hydrated && session) {
    return (
      <div className="grid min-h-dvh place-items-center bg-cream">
        <Wordmark />
      </div>
    );
  }

  return (
    <div className="relative min-h-dvh overflow-hidden bg-cream">
      <div aria-hidden className="grain pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute -left-32 top-24 size-96 rounded-full bg-gold/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 top-[-10%] size-[380px] rounded-full border border-gold/25" />
      <div aria-hidden className="pointer-events-none absolute bottom-[-14%] right-[12%] size-72 rounded-full border border-dashed border-gold/25" />

      <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-3">
          <Wordmark />
          <div className="flex items-center gap-2">
            <LangToggle />
            <ThemeToggle />
          </div>
        </header>

        <main className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-md">
            <div className="card-warm relative overflow-hidden rounded-[2rem] p-6 shadow-warm-lg sm:p-8">
              <div aria-hidden className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full border border-gold/30" />

              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-roast">
                <ShieldCheck className="size-3.5 text-brew dark:text-mist" aria-hidden />
                {t("adminLogin.badge")}
              </span>

              <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-roast sm:text-4xl">
                {t("adminLogin.title")}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-mocha">{t("adminLogin.subtitle")}</p>

              <form onSubmit={submit} noValidate className="mt-6 space-y-4">
                <Field label={t("adminLogin.name")} htmlFor="admin-name" error={nameError}>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-mocha" aria-hidden />
                    <Input
                      id="admin-name"
                      name="name"
                      autoComplete="username"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (nameError) setNameError("");
                      }}
                      placeholder={t("adminLogin.namePlaceholder")}
                      className="h-12 pl-10"
                      aria-invalid={Boolean(nameError)}
                      aria-describedby={nameError ? "admin-name-error" : undefined}
                    />
                  </div>
                </Field>

                <Field label={t("adminLogin.password")} htmlFor="admin-password" error={passwordError}>
                  <div className="relative">
                    <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-mocha" aria-hidden />
                    <Input
                      id="admin-password"
                      name="password"
                      type={showPw ? "text" : "password"}
                      inputMode="numeric"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (passwordError) setPasswordError("");
                      }}
                      placeholder={t("adminLogin.passwordPlaceholder")}
                      className="h-12 pl-10 pr-12 tracking-[0.2em]"
                      aria-invalid={Boolean(passwordError)}
                      aria-describedby={passwordError ? "admin-password-error" : undefined}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((v) => !v)}
                      aria-label={showPw ? t("adminLogin.hidePassword") : t("adminLogin.showPassword")}
                      title={showPw ? t("adminLogin.hidePassword") : t("adminLogin.showPassword")}
                      className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-mocha transition-colors hover:bg-roast/5 hover:text-roast"
                    >
                      {showPw ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
                    </button>
                  </div>
                </Field>

                <Button type="submit" variant="primary" size="lg" className="mt-1 w-full">
                  {t("adminLogin.submit")}
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
              </form>

              {/* Petunjuk akses panel */}
              <div className="mt-6 rounded-2xl border border-gold/35 bg-gold/10 p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-roast">
                  <KeyRound className="size-4 text-brew dark:text-mist" aria-hidden />
                  {t("adminLogin.hintTitle")}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-mocha">{t("adminLogin.hintNote")}</p>
                <ul className="mt-3 grid gap-2">
                  <li className="flex items-center justify-between gap-2 rounded-xl border border-goldline bg-surface px-3 py-2.5">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-roast">
                      <UserCog className="size-4 shrink-0 text-gold" aria-hidden />
                      {t("adminLogin.hintMarketing")}
                    </span>
                    <span className="price-num rounded-lg bg-forest px-2.5 py-1 font-mono text-sm font-bold tracking-[0.12em] text-gold">
                      1122
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-2 rounded-xl border border-goldline bg-surface px-3 py-2.5">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-roast">
                      <Briefcase className="size-4 shrink-0 text-gold" aria-hidden />
                      {t("adminLogin.hintManager")}
                    </span>
                    <span className="price-num rounded-lg bg-forest px-2.5 py-1 font-mono text-sm font-bold tracking-[0.12em] text-gold">
                      2233
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-2 rounded-xl border border-goldline bg-surface px-3 py-2.5">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-roast">
                      <Store className="size-4 shrink-0 text-gold" aria-hidden />
                      {t("adminLogin.hintCashier")}
                    </span>
                    <span className="price-num rounded-lg bg-forest px-2.5 py-1 font-mono text-sm font-bold tracking-[0.12em] text-gold">
                      3344
                    </span>
                  </li>
                </ul>
                <p className="mt-3 text-[0.6875rem] leading-relaxed text-mocha">
                  {t("adminLogin.exampleName")} · {t("adminLogin.secureNote")}
                </p>
              </div>
            </div>

            <p className="mt-5 text-center">
              <Link href="/beranda" className="inline-flex items-center gap-1.5 text-sm text-mocha underline-offset-4 transition-colors hover:text-roast hover:underline">
                <ArrowLeft className="size-4" aria-hidden />
                {t("adminLogin.backHome")}
              </Link>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
