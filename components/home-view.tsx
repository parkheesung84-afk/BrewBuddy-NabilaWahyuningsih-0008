"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Check,
  ChevronDown,
  CloudOff,
  Coffee,
  GraduationCap,
  Heart,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";
import { Grain, SectionHeading, buttonClass } from "@/components/ui";
import { SteamCup } from "@/components/steam-cup";
import { MenuCard } from "@/components/menu-card";
import { Reveal, staggerChild, staggerParent } from "@/components/reveal";
import { useLang } from "@/components/providers";
import { FAQ_ITEMS, MENU_ITEMS, QUICK_PROMPTS } from "@/lib/mock-data";
import { greetingKey } from "@/lib/utils";

const BENEFITS = [
  { icon: Sparkles, title: "home.b1.title", desc: "home.b1.desc" },
  { icon: ShieldCheck, title: "home.b2.title", desc: "home.b2.desc" },
  { icon: Heart, title: "home.b3.title", desc: "home.b3.desc" },
  { icon: CloudOff, title: "home.b4.title", desc: "home.b4.desc" },
];

const PERSONAS = [
  { icon: GraduationCap, title: "home.p1.title", desc: "home.p1.desc" },
  { icon: Briefcase, title: "home.p2.title", desc: "home.p2.desc" },
  { icon: Timer, title: "home.p3.title", desc: "home.p3.desc" },
];

const STEPS = [
  { n: "01", title: "home.how1.title", desc: "home.how1.desc", icon: MessageCircle },
  { n: "02", title: "home.how2.title", desc: "home.how2.desc", icon: Coffee },
  { n: "03", title: "home.how3.title", desc: "home.how3.desc", icon: Heart },
];

export function HomeView() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const [greet, setGreet] = useState<"morning" | "afternoon" | "evening" | "night">("morning");
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);
  const popular = MENU_ITEMS.filter((m) => m.popular).slice(0, 6);

  useEffect(() => {
    setGreet(greetingKey());
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="grain relative overflow-hidden bg-cream pb-20 pt-10 sm:pb-24 sm:pt-14 lg:pb-24">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-10 size-[420px] rounded-full bg-gold/10 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute right-[-10%] top-[-20%] size-[380px] rounded-full border border-gold/25" />
        <div aria-hidden className="pointer-events-none absolute right-[4%] top-[8%] size-[220px] rounded-full border border-dashed border-gold/25" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
          <motion.div
            variants={staggerParent}
            initial={reduce ? false : "hidden"}
            animate="show"
            className="relative z-10 text-center lg:text-left"
          >
            <motion.div variants={staggerChild}>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-surface/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brew shadow-warm backdrop-blur dark:text-mist">
                <Coffee className="size-3.5" aria-hidden />
                {t("home.overline")}
              </span>
            </motion.div>

            <motion.p variants={staggerChild} className="mt-6 font-display text-lg italic text-mocha sm:text-xl">
              {t(`home.greeting.${greet}`)}
            </motion.p>

            <motion.h1 variants={staggerChild} className="mt-2 text-h1 font-bold text-roast">
              {t("home.title")}
            </motion.h1>

            <motion.p variants={staggerChild} className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-mocha sm:text-lg lg:mx-0">
              {t("home.subtitle")}
            </motion.p>

            <motion.div variants={staggerChild} className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
              <Link href="/chat" className={buttonClass("primary", "lg")}>
                <MessageCircle className="size-5" aria-hidden />
                {t("common.startChat")}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link href="/katalog" className={buttonClass("secondary", "lg")}>
                {t("common.viewCatalog")}
              </Link>
            </motion.div>

            <motion.ul variants={staggerChild} className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-mocha lg:justify-start">
              {["home.trust1", "home.trust2", "home.trust3"].map((k) => (
                <li key={k} className="inline-flex items-center gap-1.5">
                  <Check className="size-4 text-matcha-strong dark:text-matcha" aria-hidden />
                  {t(k)}
                </li>
              ))}
            </motion.ul>

            <motion.div variants={staggerChild} className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mocha">
                {t("home.promptLabel")}
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
                {QUICK_PROMPTS.slice(0, 4).map((p) => (
                  <Link
                    key={p.id}
                    href={`/chat?q=${encodeURIComponent(p.query[lang])}`}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-goldline bg-surface/80 px-3.5 py-2 text-left text-[0.8125rem] font-medium text-roast shadow-warm backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:bg-surface active:scale-[0.97]"
                  >
                    <Sparkles className="size-3.5 shrink-0 text-gold" aria-hidden />
                    {p.label[lang]}
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <div className="relative">
            <SteamCup />
          </div>
        </div>
      </section>

      {/* BENEFIT BENTO */}
      <section className="relative bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading title={t("home.benefitsTitle")} subtitle={t("home.benefitsSubtitle")} />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06}>
                <article className="card-warm group relative h-full overflow-hidden rounded-3xl p-6">
                  <span aria-hidden className="absolute right-5 top-5 font-display text-4xl font-bold text-gold/25">
                    0{i + 1}
                  </span>
                  <span className="grid size-12 place-items-center rounded-2xl bg-forest text-gold shadow-warm transition-transform duration-300 group-hover:-rotate-3">
                    <b.icon className="size-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-roast">{t(b.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mocha">{t(b.desc)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MENU POPULER */}
      <section className="relative bg-surface-2/50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading align="left" title={t("home.popularTitle")} subtitle={t("home.popularSubtitle")} className="max-w-xl" />
              <Link href="/katalog" className={buttonClass("secondary", "md", "shrink-0")}>
                {t("home.popularCta")}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((item, i) => (
              <Reveal key={item.id} delay={(i % 3) * 0.07}>
                <MenuCard item={item} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PERSONA */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading overline={t("home.overline")} title={t("home.personasTitle")} subtitle={t("home.personasSubtitle")} />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PERSONAS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07}>
                <article className="card-warm relative h-full overflow-hidden rounded-3xl p-7">
                  <div aria-hidden className="absolute -right-10 -top-10 size-32 rounded-full bg-gold/10" />
                  <div aria-hidden className="absolute right-6 top-6 h-px w-10 bg-gold" />
                  <span className="grid size-13 place-items-center rounded-2xl border border-gold/40 bg-gold/15 text-brew dark:text-gold">
                    <p.icon className="size-6" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-roast">{t(p.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mocha">{t(p.desc)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CARA KERJA */}
      <section className="relative overflow-hidden bg-forest py-16 text-ondark sm:py-20">
        <Grain />
        <div aria-hidden className="pointer-events-none absolute -right-24 top-1/2 size-72 -translate-y-1/2 rounded-full border border-gold/20" />
        <div aria-hidden className="pointer-events-none absolute -left-16 bottom-0 size-56 rounded-full bg-gold/10 blur-2xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading light overline={t("home.overline")} title={t("home.howTitle")} subtitle={t("home.howSubtitle")} />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08} className="h-full">
                <article className="relative h-full rounded-3xl border border-gold/25 bg-black/10 p-6 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-bold text-gold">{s.n}</span>
                    <span className="grid size-11 place-items-center rounded-full border border-gold/40 text-gold">
                      <s.icon className="size-5" strokeWidth={1.75} aria-hidden />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-ondark">{t(s.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ondark/75">{t(s.desc)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SINGKAT */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-8">
          <Reveal>
            <div className="lg:sticky lg:top-24">
              <SectionHeading align="left" title={t("home.faqTitle")} subtitle={t("home.faqSubtitle")} />
              <Link href="/chat" className={buttonClass("primary", "md", "mt-6")}>
                <MessageCircle className="size-4" aria-hidden />
                {t("home.faqCta")}
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-3">
              {FAQ_ITEMS.slice(0, 5).map((faq) => {
                const open = openFaq === faq.id;
                const panelId = `faq-panel-${faq.id}`;
                return (
                  <div key={faq.id} className={`card-warm overflow-hidden rounded-2xl transition-colors ${open ? "border-gold/50" : ""}`}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpenFaq(open ? null : faq.id)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="font-display text-lg font-semibold leading-snug text-roast">{faq.question[lang]}</span>
                        <span className={`grid size-8 shrink-0 place-items-center rounded-full border border-gold/40 bg-gold/10 text-brew transition-transform duration-300 dark:text-gold ${open ? "rotate-180" : ""}`}>
                          <ChevronDown className="size-4" aria-hidden />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-sm leading-relaxed text-mocha">{faq.answer[lang]}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="bg-cream px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grain relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-forest px-6 py-14 text-center text-ondark shadow-warm-lg sm:px-12 sm:py-16">
            <div aria-hidden className="pointer-events-none absolute -left-16 -top-16 size-56 rounded-full border border-gold/25" />
            <div aria-hidden className="pointer-events-none absolute -bottom-20 -right-10 size-64 rounded-full bg-gold/15 blur-2xl" />
            <div aria-hidden className="pointer-events-none absolute right-10 top-8 size-24 rounded-full border border-dashed border-gold/30" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-h2 font-bold text-ondark">{t("home.ctaTitle")}</h2>
              <p className="mx-auto mt-3 max-w-xl text-base text-ondark/80">{t("home.ctaSubtitle")}</p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/chat" className={buttonClass("gold", "lg")}>
                  <MessageCircle className="size-5" aria-hidden />
                  {t("home.ctaButton")}
                </Link>
                <Link href="/preferensi" className={buttonClass("secondary", "lg", "border-ondark/35 text-ondark hover:border-ondark/60 hover:bg-ondark/10")}>
                  {t("nav.preferences")}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
