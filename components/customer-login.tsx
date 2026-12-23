"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Phone, RefreshCw, ShieldCheck, User, UserRound } from "lucide-react";
import { Button, Field, Input, buttonClass } from "@/components/ui";
import { Wordmark } from "@/components/wordmark";
import { LangToggle, ThemeToggle } from "@/components/theme-lang-toggles";
import { useLang, useStore, useToast } from "@/components/providers";

export function CustomerLogin() {
  const { t, lang } = useLang();
  const { toast } = useToast();
  const router = useRouter();
  const reduce = useReducedMotion() ?? false;
  const { hydrated, customer, saveCustomer, clearCustomer } = useStore();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    let valid = true;
    const cleanName = name.trim();
    const digits = phone.replace(/\D/g, "");

    setNameError("");
    setPhoneError("");
    setServerError("");

    if (cleanName.length < 2) {
      setNameError(t("customerLogin.errorName"));
      valid = false;
    }
    if (digits.length < 9 || digits.length > 15) {
      setPhoneError(t("customerLogin.errorPhone"));
      valid = false;
    }
    if (!valid) return;

    // Simpan identitas pelanggan ke Lakebase Postgres (Neon) melalui API route
    setSubmitting(true);
    try {
      const res = await fetch("/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: cleanName, phone: phone.trim() }),
      });
      const data = (await res.json().catch(() => null)) as
        | { customer?: { id: string; name: string; phone: string }; error?: string }
        | null;
      if (!res.ok || !data?.customer) {
        throw new Error(data?.error || "request failed");
      }

      saveCustomer({
        id: data.customer.id,
        name: data.customer.name,
        phone: data.customer.phone,
        loggedInAt: new Date().toISOString(),
      });
      toast(lang === "id" ? `Selamat datang, ${cleanName}!` : `Welcome, ${cleanName}!`, "success");
      router.replace("/beranda");
    } catch {
      setServerError(t("customerLogin.errorServer"));
    } finally {
      setSubmitting(false);
    }
  };

  const switchIdentity = () => {
    clearCustomer();
    setName("");
    setPhone("");
    setNameError("");
    setPhoneError("");
  };

  return (
    <div className="relative min-h-dvh overflow-hidden bg-cream">
      <div aria-hidden className="pointer-events-none absolute -left-28 top-10 size-80 rounded-full bg-gold/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 top-[-10%] size-[340px] rounded-full border border-gold/25" />
      <div aria-hidden className="pointer-events-none absolute bottom-[-18%] left-[15%] size-64 rounded-full border border-dashed border-gold/25" />

      {/* Halaman login pelanggan berdiri sendiri: tanpa menu navigasi situs agar fokus mengisi data */}
      <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-3">
          <Wordmark href="/pelanggan" ariaLabel={t("nav.customerLogin")} />
          <div className="flex items-center gap-2">
            <LangToggle />
            <ThemeToggle />
          </div>
        </header>

        <main className="flex flex-1 items-center justify-center py-8">
        <div className="w-full max-w-md">
          <div className="card-warm relative overflow-hidden rounded-[2rem] p-6 shadow-warm-lg sm:p-8">
            <div aria-hidden className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full border border-gold/30" />

            {!hydrated ? (
              <p className="py-10 text-center text-sm text-mocha" role="status">
                {t("common.loading")}
              </p>
            ) : customer ? (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-matcha/40 bg-matcha/15 px-3.5 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-roast">
                  <ShieldCheck className="size-3.5 text-matcha-strong dark:text-matcha" aria-hidden />
                  {t("customerLogin.welcomeBadge")}
                </span>
                <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-roast sm:text-4xl">
                  {t("customerLogin.welcomeTitle")}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-mocha">{t("customerLogin.welcomeNote")}</p>

                <div className="mt-5 rounded-2xl border border-gold/40 bg-gold/10 p-4">
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-brew dark:text-mist">
                    {t("customerLogin.recorded")}
                  </p>
                  <div className="mt-3 flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-forest text-gold">
                      <UserRound className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-xl font-semibold leading-snug text-roast">{customer.name}</p>
                      <p className="price-num mt-0.5 text-sm text-mocha">{customer.phone}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <Link href="/beranda" className={buttonClass("primary", "lg", "w-full")}>
                    {t("customerLogin.continue")}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                  <Button variant="secondary" size="md" className="w-full" onClick={switchIdentity}>
                    <RefreshCw className="size-4" aria-hidden />
                    {t("customerLogin.switch")}
                  </Button>
                </div>
              </motion.div>
            ) : (
              <>
                <h1 className="font-display text-3xl font-bold leading-tight text-roast sm:text-4xl">
                  {t("customerLogin.title")}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-mocha">{t("customerLogin.subtitle")}</p>

                <form onSubmit={submit} noValidate className="mt-6 space-y-4">
                  <Field label={t("customerLogin.name")} htmlFor="customer-name" error={nameError}>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-mocha" aria-hidden />
                      <Input
                        id="customer-name"
                        name="name"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (nameError) setNameError("");
                        }}
                        placeholder={t("customerLogin.namePlaceholder")}
                        className="h-12 pl-10"
                        aria-invalid={Boolean(nameError)}
                        aria-describedby={nameError ? "customer-name-error" : undefined}
                      />
                    </div>
                  </Field>

                  <Field
                    label={t("customerLogin.phone")}
                    htmlFor="customer-phone"
                    hint={t("customerLogin.phoneHint")}
                    error={phoneError}
                  >
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-mocha" aria-hidden />
                      <Input
                        id="customer-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={20}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (phoneError) setPhoneError("");
                        }}
                        placeholder={t("customerLogin.phonePlaceholder")}
                        className="price-num h-12 pl-10"
                        aria-invalid={Boolean(phoneError)}
                        aria-describedby={phoneError ? "customer-phone-error" : "customer-phone-hint"}
                      />
                    </div>
                  </Field>

                  {serverError && (
                    <p role="alert" className="rounded-2xl border border-berry/40 bg-berry/10 px-4 py-3 text-sm leading-relaxed text-roast">
                      {serverError}
                    </p>
                  )}
                  <Button type="submit" variant="primary" size="lg" className="mt-1 w-full" disabled={submitting}>
                    {submitting ? t("customerLogin.submitting") : t("customerLogin.submit")}
                    <ArrowRight className="size-4" aria-hidden />
                  </Button>
                  <Link href="/beranda" className={buttonClass("secondary", "md", "w-full")}>
                    {t("customerLogin.skip")}
                  </Link>
                  <p className="text-center text-xs leading-relaxed text-mocha">{t("customerLogin.skipHint")}</p>
                </form>
              </>
            )}

            <p className="mt-6 flex items-start gap-2 rounded-2xl border border-dashed border-goldline p-3.5 text-xs leading-relaxed text-mocha">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-matcha-strong dark:text-matcha" aria-hidden />
              {t("customerLogin.privacy")}
            </p>
          </div>
        </div>
        </main>
      </div>
    </div>
  );
}
