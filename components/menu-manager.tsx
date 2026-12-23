"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Lock, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Badge, Button, Field, Input, Modal, Price, Select, Switch, Textarea, inputClass } from "@/components/ui";
import { useLang, useToast } from "@/components/providers";
import { useAdminAuth } from "@/components/admin-auth";
import {
  ALLERGENS,
  ALLERGEN_LABEL,
  CAFFEINE_LABEL,
  CATEGORY_LABEL,
  CATEGORY_ORDER,
  MENU_ITEMS,
  TAG_LABEL,
  type AllergenId,
  type CaffeineLevel,
  type CategoryId,
  type MenuItem,
  type TagId,
} from "@/lib/mock-data";
import { cn, formatRupiah, uid } from "@/lib/utils";

const TAGS: TagId[] = ["manis", "pahit", "segar", "krimi", "dingin", "panas", "gurih", "panggang"];

function levelFromMg(mg: number): CaffeineLevel {
  if (mg <= 0) return "bebas";
  if (mg <= 50) return "rendah";
  if (mg <= 100) return "sedang";
  return "tinggi";
}

interface FormState {
  name: string;
  category: CategoryId;
  price: string;
  caffeineMg: string;
  calories: string;
  allergens: AllergenId[];
  tags: TagId[];
  desc: string;
}

const EMPTY_FORM: FormState = {
  name: "",
  category: "kopi",
  price: "30000",
  caffeineMg: "0",
  calories: "0",
  allergens: [],
  tags: [],
  desc: "",
};

export function MenuManager() {
  const { t, lang } = useLang();
  const { toast } = useToast();
  const { session } = useAdminAuth();
  // Kelola menu (tambah/edit/hapus/ketersediaan) hanya untuk Manajer
  const isManager = session?.role === "manager";
  const [items, setItems] = useState<MenuItem[]>(MENU_ITEMS);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [nameError, setNameError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<MenuItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) =>
      [i.name, CATEGORY_LABEL[i.category].id, CATEGORY_LABEL[i.category].en, i.desc.id, i.desc.en]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [items, query]);

  const openAdd = () => {
    if (!isManager) return;
    setEditing(null);
    setForm(EMPTY_FORM);
    setNameError("");
    setModalOpen(true);
  };

  const openEdit = (item: MenuItem) => {
    if (!isManager) return;
    setEditing(item);
    setForm({
      name: item.name,
      category: item.category,
      price: String(item.price),
      caffeineMg: String(item.caffeineMg),
      calories: String(item.calories),
      allergens: [...item.allergens],
      tags: [...item.tags],
      desc: item.desc[lang],
    });
    setNameError("");
    setModalOpen(true);
  };

  // Pintasan dari dashboard Manajer: /admin/menu?new=1 langsung membuka form Tambah Menu
  useEffect(() => {
    if (!isManager) return;
    if (new URLSearchParams(window.location.search).get("new") === "1") {
      openAdd();
      window.history.replaceState({}, "", "/admin/menu");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isManager]);

  const toggle = <T,>(list: T[], value: T): T[] =>
    list.includes(value) ? list.filter((x) => x !== value) : [...list, value];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2) {
      setNameError(lang === "id" ? "Nama menu minimal 2 karakter." : "Menu name must be at least 2 characters.");
      return;
    }
    const price = Math.max(0, Number(form.price) || 0);
    const caffeineMg = Math.max(0, Number(form.caffeineMg) || 0);
    const calories = Math.max(0, Number(form.calories) || 0);
    const descOther = editing ? editing.desc[lang === "id" ? "en" : "id"] : form.desc.trim();
    const descText = form.desc.trim() || (lang === "id" ? "Deskripsi belum diisi." : "No description yet.");

    if (editing) {
      setItems((prev) =>
        prev.map((it) =>
          it.id === editing.id
            ? {
                ...it,
                name: form.name.trim(),
                category: form.category,
                price,
                caffeineMg,
                calories,
                caffeineLevel: levelFromMg(caffeineMg),
                allergens: form.allergens,
                tags: form.tags,
                desc: lang === "id" ? { id: descText, en: descOther } : { id: descOther, en: descText },
              }
            : it
        )
      );
      toast(t("admin.menuUpdated"), "success");
    } else {
      // Tahap UI: perubahan hanya di state lokal. TODO(tahap backend): POST/PUT/DELETE ke Prisma.
      const newItem: MenuItem = {
        id: uid("m"),
        name: form.name.trim(),
        category: form.category,
        price,
        caffeineMg,
        calories,
        caffeineLevel: levelFromMg(caffeineMg),
        allergens: form.allergens,
        tags: form.tags,
        desc: lang === "id" ? { id: descText, en: descOther } : { id: descOther, en: descText },
        icon: "cup",
        tint: ["#efe1cb", "#d9b88a"],
        temperature: ["dingin", "panas"],
        available: true,
      };
      setItems((prev) => [newItem, ...prev]);
      toast(t("admin.menuAdded"), "success");
    }
    setModalOpen(false);
  };

  const confirmDelete = () => {
    if (!isManager || !deleteTarget) return;
    setItems((prev) => prev.filter((i) => i.id !== deleteTarget.id));
    setDeleteTarget(null);
    toast(t("admin.menuDeleted"), "info");
  };

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brew dark:text-mist">{t("admin.shellTitle")}</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-roast sm:text-4xl">{t("admin.menuTitle")}</h1>
          <p className="mt-2 text-mocha">{t("admin.menuSubtitle")}</p>
        </div>
        {isManager && (
          <Button variant="primary" size="md" onClick={openAdd} className="shrink-0">
            <Plus className="size-4" aria-hidden />
            {t("admin.addMenu")}
          </Button>
        )}
      </div>

      {!isManager && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-gold/40 bg-gold/10 p-4 text-sm leading-relaxed text-roast">
          <Lock className="mt-0.5 size-4 shrink-0 text-brew dark:text-mist" aria-hidden />
          <p>
            <strong className="font-semibold">{t("admin.menuReadOnlyTitle")}.</strong>{" "}
            {session?.role === "cashier" ? t("admin.menuCashierDesc") : t("admin.menuReadOnlyDesc")}
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-mocha" aria-hidden />
          <label htmlFor="menu-search" className="sr-only">{t("admin.searchMenu")}</label>
          <input
            id="menu-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("admin.searchMenu")}
            className={cn(inputClass, "h-11 rounded-full pl-10")}
          />
        </div>
        <p className="text-xs text-mocha">{t("common.demoChangesNote")}</p>
      </div>

      {/* Tabel desktop */}
      <div className="card-warm mt-5 hidden overflow-hidden rounded-3xl md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left text-sm">
            <caption className="sr-only">{t("admin.menuTitle")}</caption>
            <thead className="bg-surface-2/70 text-xs uppercase tracking-[0.08em] text-mocha">
              <tr>
                {[t("admin.colName"), t("admin.colCategory"), t("admin.colPrice"), t("admin.colCaffeine"), t("admin.colCalories"), t("admin.colAllergens"), t("admin.colAvailable"), ...(isManager ? [t("admin.colActions")] : [])].map((h, i, arr) => (
                  <th key={h} scope="col" className={cn("px-4 py-3.5 font-semibold", isManager && i === arr.length - 1 && "text-right")}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const available = item.available !== false;
                return (
                  <tr key={item.id} className="border-t border-goldline align-middle transition-colors hover:bg-gold/5">
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-roast">{item.name}</p>
                      <p className="mt-0.5 line-clamp-1 max-w-[240px] text-xs text-mocha">{item.desc[lang]}</p>
                    </td>
                    <td className="px-4 py-3.5 text-mocha">{CATEGORY_LABEL[item.category][lang]}</td>
                    <td className="px-4 py-3.5"><Price value={item.price} className="text-roast" /></td>
                    <td className="px-4 py-3.5 text-mocha">
                      <span className="price-num">{item.caffeineMg} mg</span>
                      <span className="block text-xs">{CAFFEINE_LABEL[item.caffeineLevel][lang]}</span>
                    </td>
                    <td className="px-4 py-3.5 price-num text-mocha">{item.calories} kkal</td>
                    <td className="px-4 py-3.5">
                      {item.allergens.length ? (
                        <div className="flex flex-wrap gap-1">
                          {item.allergens.map((a) => (
                            <Badge key={a} variant="warning" className="text-[0.5625rem]">{ALLERGEN_LABEL[a][lang]}</Badge>
                          ))}
                        </div>
                      ) : (
                        <span className="text-xs text-mocha">{t("admin.none")}</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      {/* Ketersediaan menu: boleh diubah Manajer maupun Store Leader */}
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={available}
                          onChange={(v) => setItems((prev) => prev.map((it) => (it.id === item.id ? { ...it, available: v } : it)))}
                          label={`${t("admin.colAvailable")}: ${item.name}`}
                        />
                        <span className="text-xs text-mocha">{available ? t("admin.available") : t("admin.unavailable")}</span>
                      </div>
                    </td>
                    {isManager && (
                      <td className="px-4 py-3.5">
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(item)}
                            aria-label={`${t("common.edit")}: ${item.name}`}
                            className="grid size-10 place-items-center rounded-full border border-goldline text-roast transition-colors hover:border-brew hover:bg-brew/10"
                          >
                            <Pencil className="size-4" aria-hidden />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(item)}
                            aria-label={`${t("common.delete")}: ${item.name}`}
                            className="grid size-10 place-items-center rounded-full border border-goldline text-mocha transition-colors hover:border-berry/50 hover:bg-berry/10 hover:text-berry-soft"
                          >
                            <Trash2 className="size-4" aria-hidden />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="px-6 py-10 text-center text-sm text-mocha">{t("admin.noResults")}</p>
        )}
      </div>

      {/* Kartu mobile */}
      <ul className="mt-5 space-y-3 md:hidden">
        {filtered.map((item) => {
          const available = item.available !== false;
          return (
            <li key={item.id} className="card-warm rounded-3xl p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display text-lg font-semibold leading-snug text-roast">{item.name}</p>
                  <p className="text-xs text-mocha">{CATEGORY_LABEL[item.category][lang]} · {CAFFEINE_LABEL[item.caffeineLevel][lang]}</p>
                </div>
                <Price value={item.price} className="shrink-0 text-roast" />
              </div>
              <p className="mt-2 text-xs text-mocha">
                {item.caffeineMg} mg · {item.calories} kkal ·{" "}
                {item.allergens.length ? item.allergens.map((a) => ALLERGEN_LABEL[a][lang]).join(", ") : t("admin.none")}
              </p>
              <div className="mt-3 flex items-center justify-between gap-2 border-t border-goldline pt-3">
                <div className="flex items-center gap-2">
                  <Switch
                    checked={available}
                    onChange={(v) => setItems((prev) => prev.map((it) => (it.id === item.id ? { ...it, available: v } : it)))}
                    label={`${t("admin.colAvailable")}: ${item.name}`}
                  />
                  <span className="text-xs text-mocha">{available ? t("admin.available") : t("admin.unavailable")}</span>
                </div>
                {isManager && (
                  <div className="flex gap-1.5">
                    <button type="button" onClick={() => openEdit(item)} aria-label={`${t("common.edit")}: ${item.name}`} className="grid size-11 place-items-center rounded-full border border-goldline text-roast">
                      <Pencil className="size-4" aria-hidden />
                    </button>
                    <button type="button" onClick={() => setDeleteTarget(item)} aria-label={`${t("common.delete")}: ${item.name}`} className="grid size-11 place-items-center rounded-full border border-goldline text-mocha hover:text-berry-soft">
                      <Trash2 className="size-4" aria-hidden />
                    </button>
                  </div>
                )}
              </div>
            </li>
          );
        })}
        {filtered.length === 0 && <li className="card-warm rounded-3xl p-8 text-center text-sm text-mocha">{t("admin.noResults")}</li>}
      </ul>

      {/* Modal form */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? t("admin.editMenu") : t("admin.addMenu")}
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setModalOpen(false)}>{t("common.cancel")}</Button>
            <Button variant="primary" size="sm" type="submit" form="menu-form">{t("common.save")}</Button>
          </>
        }
      >
        <form id="menu-form" onSubmit={submit} noValidate className="space-y-4">
          <Field label={t("admin.colName")} htmlFor="menu-name" error={nameError}>
            <Input
              id="menu-name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder={lang === "id" ? "Contoh: Kopi Susu Aren" : "e.g. Palm Sugar Latte"}
              aria-invalid={Boolean(nameError)}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("admin.colCategory")} htmlFor="menu-category">
              <Select id="menu-category" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as CategoryId }))}>
                {CATEGORY_ORDER.map((c) => (
                  <option key={c} value={c}>{CATEGORY_LABEL[c][lang]}</option>
                ))}
              </Select>
            </Field>
            <Field label={t("admin.formPrice")} htmlFor="menu-price">
              <Input id="menu-price" type="number" min={0} step={1000} value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} />
            </Field>
            <Field label={t("admin.formCaffeine")} htmlFor="menu-caffeine">
              <Input id="menu-caffeine" type="number" min={0} step={5} value={form.caffeineMg} onChange={(e) => setForm((f) => ({ ...f, caffeineMg: e.target.value }))} />
            </Field>
            <Field label={t("admin.formCalories")} htmlFor="menu-calories">
              <Input id="menu-calories" type="number" min={0} step={10} value={form.calories} onChange={(e) => setForm((f) => ({ ...f, calories: e.target.value }))} />
            </Field>
          </div>

          <div>
            <p className="text-sm font-semibold text-roast">{t("admin.formAllergens")}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {ALLERGENS.map((a) => {
                const active = form.allergens.includes(a);
                return (
                  <button
                    key={a}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setForm((f) => ({ ...f, allergens: toggle(f.allergens, a) }))}
                    className={cn(
                      "min-h-10 rounded-full border px-3.5 text-sm font-medium transition-colors",
                      active ? "border-caramel bg-caramel text-[#2B2118]" : "border-goldline bg-surface text-mocha hover:border-gold/60"
                    )}
                  >
                    {ALLERGEN_LABEL[a][lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-roast">{t("admin.formTags")}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {TAGS.map((tag) => {
                const active = form.tags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setForm((f) => ({ ...f, tags: toggle(f.tags, tag) }))}
                    className={cn(
                      "min-h-10 rounded-full border px-3.5 text-sm font-medium transition-colors",
                      active ? "border-brew bg-brew text-white dark:border-mist dark:bg-mist/20 dark:text-ondark" : "border-goldline bg-surface text-mocha hover:border-gold/60"
                    )}
                  >
                    {TAG_LABEL[tag][lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <Field label={t("admin.formDesc")} htmlFor="menu-desc">
            <Textarea id="menu-desc" value={form.desc} onChange={(e) => setForm((f) => ({ ...f, desc: e.target.value }))} placeholder={t("admin.formDescPlaceholder")} />
          </Field>

          <p className="rounded-2xl bg-surface-2/70 px-4 py-3 text-xs leading-relaxed text-mocha">
            {t("common.demoChangesNote")} {t("menu.detailNote")}
            {form.price !== "" && <span className="ml-1">· {formatRupiah(Number(form.price) || 0)}</span>}
          </p>
        </form>
      </Modal>

      {/* Konfirmasi hapus */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title={t("admin.deleteMenuTitle")}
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
          {t("admin.deleteMenuDesc")}
          {deleteTarget && <strong className="mt-2 block font-semibold text-roast">{deleteTarget.name}</strong>}
        </p>
      </Modal>
    </div>
  );
}
