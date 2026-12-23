"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Lock, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Badge, Button, Field, Input, Modal, Select, Textarea, inputClass } from "@/components/ui";
import { useLang, useToast } from "@/components/providers";
import { useAdminAuth } from "@/components/admin-auth";
import { FAQ_ITEMS, type FaqItem } from "@/lib/mock-data";
import { cn, uid } from "@/lib/utils";

const FAQ_CATEGORIES: FaqItem["category"][] = ["Operasional", "Menu", "Alergen", "Loyalitas", "Akun", "Tentang"];

interface FormState {
  question: string;
  answer: string;
  category: FaqItem["category"];
  keywords: string;
}

const EMPTY_FORM: FormState = { question: "", answer: "", category: "Menu", keywords: "" };

export function FaqManager() {
  const { t, lang } = useLang();
  const { toast } = useToast();
  const { session } = useAdminAuth();
  // Tambah FAQ boleh untuk semua peran; edit & hapus FAQ hanya untuk Manajer
  const isManager = session?.role === "manager";
  const [items, setItems] = useState<FaqItem[]>(FAQ_ITEMS);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<FaqItem | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<{ question?: string; answer?: string }>({});
  const [deleteTarget, setDeleteTarget] = useState<FaqItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((f) =>
      [f.question.id, f.question.en, f.answer.id, f.answer.en, f.category, ...f.keywords].join(" ").toLowerCase().includes(q)
    );
  }, [items, query]);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (item: FaqItem) => {
    if (!isManager) return;
    setEditing(item);
    setForm({
      question: item.question[lang],
      answer: item.answer[lang],
      category: item.category,
      keywords: item.keywords.join(", "),
    });
    setErrors({});
    setModalOpen(true);
  };

  // Pintasan dari dashboard: /admin/faq?new=1 langsung membuka form Tambah FAQ (semua peran)
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("new") === "1") {
      openAdd();
      window.history.replaceState({}, "", "/admin/faq");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (form.question.trim().length < 5) next.question = lang === "id" ? "Pertanyaan minimal 5 karakter." : "Question must be at least 5 characters.";
    if (form.answer.trim().length < 10) next.answer = lang === "id" ? "Jawaban minimal 10 karakter." : "Answer must be at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const keywords = form.keywords
      .split(",")
      .map((k) => k.trim().toLowerCase())
      .filter(Boolean);
    const other = lang === "id" ? "en" : "id";

    if (editing) {
      setItems((prev) =>
        prev.map((f) =>
          f.id === editing.id
            ? {
                ...f,
                category: form.category,
                question: { ...f.question, [lang]: form.question.trim() },
                answer: { ...f.answer, [lang]: form.answer.trim() },
                keywords,
              }
            : f
        )
      );
      toast(t("admin.faqUpdated"), "success");
    } else {
      const newItem: FaqItem = {
        id: uid("f"),
        category: form.category,
        question: { id: "", en: "", [lang]: form.question.trim() } as FaqItem["question"],
        answer: { id: "", en: "", [lang]: form.answer.trim() } as FaqItem["answer"],
        keywords,
      };
      // Pastikan bahasa lain punya teks (placeholder = salinan) agar UI tidak kosong
      if (!newItem.question[other]) newItem.question[other] = form.question.trim();
      if (!newItem.answer[other]) newItem.answer[other] = form.answer.trim();
      setItems((prev) => [newItem, ...prev]);
      toast(t("admin.faqAdded"), "success");
    }
    setModalOpen(false);
  };

  const confirmDelete = () => {
    if (!isManager || !deleteTarget) return;
    setItems((prev) => prev.filter((f) => f.id !== deleteTarget.id));
    setDeleteTarget(null);
    toast(t("admin.faqDeleted"), "info");
  };

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brew dark:text-mist">{t("admin.shellTitle")}</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-roast sm:text-4xl">{t("admin.faqTitle")}</h1>
          <p className="mt-2 text-mocha">{t("admin.faqSubtitle")}</p>
        </div>
        <Button variant="primary" size="md" onClick={openAdd} className="shrink-0">
          <Plus className="size-4" aria-hidden />
          {t("admin.addFaq")}
        </Button>
      </div>

      {!isManager && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-gold/40 bg-gold/10 p-4 text-sm leading-relaxed text-roast">
          <Lock className="mt-0.5 size-4 shrink-0 text-brew dark:text-mist" aria-hidden />
          <p>
            <strong className="font-semibold">{t("admin.faqLimitedTitle")}.</strong> {t("admin.faqLimitedDesc")}
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-mocha" aria-hidden />
          <label htmlFor="faq-search" className="sr-only">{t("admin.searchFaq")}</label>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("admin.searchFaq")}
            className={cn(inputClass, "h-11 rounded-full pl-10")}
          />
        </div>
        <p className="text-xs text-mocha">{t("common.demoChangesNote")}</p>
      </div>

      {/* Tabel desktop */}
      <div className="card-warm mt-5 hidden overflow-hidden rounded-3xl md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left text-sm">
            <caption className="sr-only">{t("admin.faqTitle")}</caption>
            <thead className="bg-surface-2/70 text-xs uppercase tracking-[0.08em] text-mocha">
              <tr>
                {[t("admin.colQuestion"), t("admin.colFaqCategory"), t("admin.colAnswer"), t("admin.colKeywords"), ...(isManager ? [t("admin.colActions")] : [])].map((h, i, arr) => (
                  <th key={h} scope="col" className={cn("px-4 py-3.5 font-semibold", isManager && i === arr.length - 1 && "text-right")}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((faq) => (
                <tr key={faq.id} className="border-t border-goldline align-top transition-colors hover:bg-gold/5">
                  <td className="max-w-[260px] px-4 py-3.5 font-semibold text-roast">{faq.question[lang]}</td>
                  <td className="px-4 py-3.5">
                    <Badge variant="brew">{faq.category}</Badge>
                  </td>
                  <td className="max-w-[360px] px-4 py-3.5">
                    <p className="line-clamp-2 text-mocha">{faq.answer[lang]}</p>
                  </td>
                  <td className="max-w-[200px] px-4 py-3.5">
                    <div className="flex flex-wrap gap-1">
                      {faq.keywords.slice(0, 4).map((k) => (
                        <span key={k} className="rounded-full bg-surface-2 px-2 py-0.5 text-xs text-mocha">{k}</span>
                      ))}
                      {faq.keywords.length > 4 && <span className="text-xs text-mocha">+{faq.keywords.length - 4}</span>}
                    </div>
                  </td>
                  {isManager && (
                    <td className="px-4 py-3.5">
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(faq)}
                          aria-label={`${t("common.edit")}: ${faq.question[lang]}`}
                          className="grid size-10 place-items-center rounded-full border border-goldline text-roast transition-colors hover:border-brew hover:bg-brew/10"
                        >
                          <Pencil className="size-4" aria-hidden />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(faq)}
                          aria-label={`${t("common.delete")}: ${faq.question[lang]}`}
                          className="grid size-10 place-items-center rounded-full border border-goldline text-mocha transition-colors hover:border-berry/50 hover:bg-berry/10 hover:text-berry-soft"
                        >
                          <Trash2 className="size-4" aria-hidden />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <p className="px-6 py-10 text-center text-sm text-mocha">{t("admin.noResults")}</p>}
      </div>

      {/* Kartu mobile */}
      <ul className="mt-5 space-y-3 md:hidden">
        {filtered.map((faq) => (
          <li key={faq.id} className="card-warm rounded-3xl p-4">
            <div className="flex items-start justify-between gap-3">
              <p className="font-display text-lg font-semibold leading-snug text-roast">{faq.question[lang]}</p>
              <Badge variant="brew" className="shrink-0">{faq.category}</Badge>
            </div>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-mocha">{faq.answer[lang]}</p>
            <div className="mt-3 flex items-center justify-between gap-2 border-t border-goldline pt-3">
              <div className="flex flex-wrap gap-1">
                {faq.keywords.slice(0, 3).map((k) => (
                  <span key={k} className="rounded-full bg-surface-2 px-2 py-0.5 text-xs text-mocha">{k}</span>
                ))}
              </div>
              {isManager && (
                <div className="flex shrink-0 gap-1.5">
                  <button type="button" onClick={() => openEdit(faq)} aria-label={`${t("common.edit")}: ${faq.question[lang]}`} className="grid size-11 place-items-center rounded-full border border-goldline text-roast">
                    <Pencil className="size-4" aria-hidden />
                  </button>
                  <button type="button" onClick={() => setDeleteTarget(faq)} aria-label={`${t("common.delete")}: ${faq.question[lang]}`} className="grid size-11 place-items-center rounded-full border border-goldline text-mocha hover:text-berry-soft">
                    <Trash2 className="size-4" aria-hidden />
                  </button>
                </div>
              )}
            </div>
          </li>
        ))}
        {filtered.length === 0 && <li className="card-warm rounded-3xl p-8 text-center text-sm text-mocha">{t("admin.noResults")}</li>}
      </ul>

      {/* Modal form */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? t("admin.editFaq") : t("admin.addFaq")}
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setModalOpen(false)}>{t("common.cancel")}</Button>
            <Button variant="primary" size="sm" type="submit" form="faq-form">{t("common.save")}</Button>
          </>
        }
      >
        <form id="faq-form" onSubmit={submit} noValidate className="space-y-4">
          <Field label={t("admin.formQuestion")} htmlFor="faq-question" error={errors.question}>
            <Input
              id="faq-question"
              value={form.question}
              onChange={(e) => setForm((f) => ({ ...f, question: e.target.value }))}
              placeholder={lang === "id" ? "Contoh: Apakah ada menu tanpa gula?" : "e.g. Do you have sugar-free options?"}
              aria-invalid={Boolean(errors.question)}
            />
          </Field>

          <Field label={t("admin.formFaqCategory")} htmlFor="faq-category">
            <Select id="faq-category" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as FaqItem["category"] }))}>
              {FAQ_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </Select>
          </Field>

          <Field label={t("admin.formAnswer")} htmlFor="faq-answer" error={errors.answer}>
            <Textarea
              id="faq-answer"
              value={form.answer}
              onChange={(e) => setForm((f) => ({ ...f, answer: e.target.value }))}
              placeholder={lang === "id" ? "Tulis jawaban yang jelas dan hangat…" : "Write a clear, friendly answer…"}
              aria-invalid={Boolean(errors.answer)}
              className="min-h-32"
            />
          </Field>

          <Field label={t("admin.formKeywords")} htmlFor="faq-keywords" hint={lang === "id" ? "Contoh: kafein, tanpa kafein, decaf" : "e.g. caffeine, decaf, caffeine-free"}>
            <Input
              id="faq-keywords"
              value={form.keywords}
              onChange={(e) => setForm((f) => ({ ...f, keywords: e.target.value }))}
              placeholder="kata kunci, dipisah, koma"
            />
          </Field>

          <p className="rounded-2xl bg-surface-2/70 px-4 py-3 text-xs leading-relaxed text-mocha">{t("common.demoChangesNote")}</p>
        </form>
      </Modal>

      {/* Konfirmasi hapus */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title={t("admin.deleteFaqTitle")}
        maxWidth="max-w-md"
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setDeleteTarget(null)}>{t("common.cancel")}</Button>
            <Button variant="danger" size="sm" onClick={confirmDelete}>
              <Trash2 className="size-4" aria-hidden />
              {t("common.delete")}
            </Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-mocha">
          {t("admin.deleteFaqDesc")}
          {deleteTarget && <strong className="mt-2 block font-semibold text-roast">{deleteTarget.question[lang]}</strong>}
        </p>
      </Modal>
    </div>
  );
}
