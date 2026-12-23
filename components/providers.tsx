"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
import { translate, type Lang } from "@/lib/i18n";
import { readJson, uid, writeJson } from "@/lib/utils";
import {
  DEFAULT_PREFERENCES,
  type ChatSession,
  type Preferences,
} from "@/lib/mock-data";

/* ---------------- Theme ---------------- */
type Theme = "light" | "dark";
interface ThemeCtx {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
}
const ThemeContext = createContext<ThemeCtx | null>(null);

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    const stored = readJson<Theme | null>("brewbuddy:theme", null);
    const prefersDark =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial: Theme = stored === "dark" || stored === "light" ? stored : prefersDark ? "dark" : "light";
    setThemeState(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    document.documentElement.dataset.theme = t;
    writeJson("brewbuddy:theme", t);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      writeJson("brewbuddy:theme", next);
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/* ---------------- Language ---------------- */
interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: (key: string) => string;
  bi: <T extends { id: string; en: string }>(value: T) => string;
}
const LangContext = createContext<LangCtx | null>(null);

function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");

  useEffect(() => {
    const stored = readJson<Lang | null>("brewbuddy:lang", null);
    if (stored === "en" || stored === "id") setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    writeJson("brewbuddy:lang", l);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: Lang = prev === "id" ? "en" : "id";
      writeJson("brewbuddy:lang", next);
      return next;
    });
  }, []);

  const value = useMemo<LangCtx>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: (key: string) => translate(lang, key),
      bi: (v) => v[lang],
    }),
    [lang, setLang, toggleLang]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

/* ---------------- Toast ---------------- */
type ToastVariant = "success" | "error" | "info" | "warning";
interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
}
interface ToastCtx {
  toast: (message: string, variant?: ToastVariant) => void;
}
const ToastContext = createContext<ToastCtx | null>(null);

const toastStyles: Record<ToastVariant, string> = {
  success: "border-matcha/50 bg-surface text-roast",
  error: "border-berry/50 bg-surface text-roast",
  warning: "border-caramel/60 bg-surface text-roast",
  info: "border-gold/50 bg-surface text-roast",
};
const toastIcon: Record<ToastVariant, ReactNode> = {
  success: <CheckCircle2 className="size-5 shrink-0 text-matcha-strong" aria-hidden />,
  error: <XCircle className="size-5 shrink-0 text-berry-soft" aria-hidden />,
  warning: <AlertTriangle className="size-5 shrink-0 text-caramel" aria-hidden />,
  info: <Info className="size-5 shrink-0 text-brew dark:text-mist" aria-hidden />,
};

function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const toast = useCallback((message: string, variant: ToastVariant = "info") => {
    const id = uid("toast");
    setItems((prev) => [...prev.slice(-3), { id, message, variant }]);
    window.setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }, 3400);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-4 bottom-5 z-[120] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:items-end"
        role="region"
        aria-live="polite"
        aria-label="Notifikasi"
      >
        <AnimatePresence initial={false}>
          {items.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border px-4 py-3 text-sm shadow-warm-lg ${toastStyles[item.variant]}`}
            >
              {toastIcon[item.variant]}
              <p className="leading-snug">{item.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

/* ---------------- Store: favorit, preferensi, riwayat, identitas pelanggan ---------------- */
export interface Customer {
  /** UUID baris customers di Lakebase Postgres (Neon); opsional untuk data lama di localStorage. */
  id?: string;
  name: string;
  phone: string;
  loggedInAt: string;
}

interface StoreCtx {
  hydrated: boolean;
  favorites: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string, name?: string) => void;
  preferences: Preferences;
  savePreferences: (p: Preferences) => void;
  resetPreferences: () => void;
  sessions: ChatSession[];
  activeId: string | null;
  setActiveId: (id: string | null) => void;
  saveSession: (session: ChatSession) => void;
  deleteSession: (id: string) => void;
  /** Identitas pelanggan dari halaman login via barcode (/pelanggan). */
  customer: Customer | null;
  saveCustomer: (customer: Customer) => void;
  clearCustomer: () => void;
}
const StoreContext = createContext<StoreCtx | null>(null);

/* ---------------- Privasi riwayat chat per pelanggan ----------------
 * Setiap pelanggan punya kunci localStorage sendiri berdasarkan nomor telepon
 * (unik di tabel customers). Tamu punya kunci terpisah. Dengan begitu riwayat
 * milik satu pengguna tidak pernah dimuat/ditampilkan untuk pengguna lain.
 */
const GUEST_SCOPE = "guest";
const LEGACY_SESSIONS_KEY = "brewbuddy:sessions";
const LEGACY_ACTIVE_KEY = "brewbuddy:activeSession";

function scopeFromPhone(phone?: string | null): string {
  const digits = (phone ?? "").replace(/\D/g, "");
  return digits ? `user-${digits}` : GUEST_SCOPE;
}

function scopeForCustomer(customer: Customer | null): string {
  return customer ? scopeFromPhone(customer.phone) : GUEST_SCOPE;
}

function sessionsKey(scope: string): string {
  return `brewbuddy:${scope}:sessions`;
}

function activeSessionKey(scope: string): string {
  return `brewbuddy:${scope}:activeSession`;
}

function sortSessions(list: ChatSession[]): ChatSession[] {
  return [...list].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
}

/**
 * Migrasi sekali jalan dari format lama (`brewbuddy:sessions` yang dipakai
 * bersama semua pengguna). Tiap sesi dipindahkan ke kunci pemiliknya saja:
 * sesi dengan nomor telepon → kunci pelanggan tersebut, tanpa nomor → kunci tamu.
 * Kunci lama dihapus agar tidak bocor ke pengguna lain di perangkat yang sama.
 */
function migrateLegacyChatHistory() {
  if (typeof window === "undefined") return;
  try {
    const legacy = readJson<ChatSession[] | null>(LEGACY_SESSIONS_KEY, null);
    if (Array.isArray(legacy)) {
      const buckets = new Map<string, ChatSession[]>();
      for (const session of legacy) {
        if (!session || typeof session.id !== "string") continue;
        const scope = scopeFromPhone(session.customerPhone);
        const list = buckets.get(scope) ?? [];
        list.push(session);
        buckets.set(scope, list);
      }
      for (const [scope, incoming] of buckets) {
        const existing = readJson<ChatSession[]>(sessionsKey(scope), []);
        const map = new Map(existing.map((s) => [s.id, s]));
        for (const s of incoming) {
          if (!map.has(s.id)) map.set(s.id, s);
        }
        window.localStorage.setItem(sessionsKey(scope), JSON.stringify(sortSessions([...map.values()])));
      }
      const legacyActive = readJson<string | null>(LEGACY_ACTIVE_KEY, null);
      if (legacyActive) {
        for (const [scope, list] of buckets) {
          if (list.some((s) => s.id === legacyActive)) {
            if (!window.localStorage.getItem(activeSessionKey(scope))) {
              window.localStorage.setItem(activeSessionKey(scope), JSON.stringify(legacyActive));
            }
            break;
          }
        }
      }
    }
    // Hanya hapus format lama setelah semua sesi berhasil dipindahkan ke kunci pemiliknya.
    window.localStorage.removeItem(LEGACY_SESSIONS_KEY);
    window.localStorage.removeItem(LEGACY_ACTIVE_KEY);
  } catch {
    /* localStorage diblokir/penuh: biarkan format lama utuh, jangan tampilkan ke pengguna lain */
  }
}

function StoreProvider({ children }: { children: ReactNode }) {
  const { t } = useLang();
  const { toast } = useToast();
  const [hydrated, setHydrated] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [preferences, setPreferences] = useState<Preferences>(DEFAULT_PREFERENCES);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeId, setActiveIdState] = useState<string | null>(null);
  const [customer, setCustomer] = useState<Customer | null>(null);
  // Ref agar penulisan riwayat selalu memakai kunci pemilik yang sedang aktif.
  const scopeRef = useRef<string>(GUEST_SCOPE);

  const loadScope = useCallback((nextScope: string) => {
    scopeRef.current = nextScope;
    setSessions(readJson<ChatSession[]>(sessionsKey(nextScope), []));
    setActiveIdState(readJson<string | null>(activeSessionKey(nextScope), null));
  }, []);

  useEffect(() => {
    migrateLegacyChatHistory();
    setFavorites(readJson<string[]>("brewbuddy:favorites", []));
    setPreferences({ ...DEFAULT_PREFERENCES, ...readJson<Partial<Preferences>>("brewbuddy:prefs", {}) });
    const storedCustomer = readJson<Customer | null>("brewbuddy:customer", null);
    const validCustomer = storedCustomer && storedCustomer.name && storedCustomer.phone ? storedCustomer : null;
    if (validCustomer) setCustomer(validCustomer);
    loadScope(scopeForCustomer(validCustomer));
    setHydrated(true);
  }, [loadScope]);

  const saveCustomer = useCallback(
    (c: Customer) => {
      setCustomer(c);
      writeJson("brewbuddy:customer", c);
      // Langsung ganti ke ruang riwayat milik pelanggan ini (bukan riwayat pengguna sebelumnya).
      loadScope(scopeForCustomer(c));
    },
    [loadScope]
  );

  const clearCustomer = useCallback(() => {
    setCustomer(null);
    writeJson("brewbuddy:customer", null);
    loadScope(GUEST_SCOPE);
  }, [loadScope]);

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  const toggleFavorite = useCallback(
    (id: string, name?: string) => {
      const exists = favorites.includes(id);
      const next = exists ? favorites.filter((x) => x !== id) : [...favorites, id];
      setFavorites(next);
      writeJson("brewbuddy:favorites", next);
      toast(
        `${exists ? t("common.favoriteRemove") : t("common.favoriteAdd")}${name ? `: ${name}` : ""}`,
        exists ? "info" : "success"
      );
    },
    [favorites, t, toast]
  );

  const savePreferences = useCallback((p: Preferences) => {
    setPreferences(p);
    writeJson("brewbuddy:prefs", p);
  }, []);

  const resetPreferences = useCallback(() => {
    setPreferences(DEFAULT_PREFERENCES);
    writeJson("brewbuddy:prefs", DEFAULT_PREFERENCES);
  }, []);

  const setActiveId = useCallback((id: string | null) => {
    setActiveIdState(id);
    writeJson(activeSessionKey(scopeRef.current), id);
  }, []);

  const saveSession = useCallback((session: ChatSession) => {
    const key = sessionsKey(scopeRef.current);
    setSessions((prev) => {
      const next = sortSessions([session, ...prev.filter((s) => s.id !== session.id)]);
      writeJson(key, next);
      return next;
    });
  }, []);

  const deleteSession = useCallback(
    (id: string) => {
      const key = sessionsKey(scopeRef.current);
      setSessions((prev) => {
        const next = prev.filter((s) => s.id !== id);
        writeJson(key, next);
        return next;
      });
      setActiveIdState((prev) => {
        if (prev === id) {
          writeJson(activeSessionKey(scopeRef.current), null);
          return null;
        }
        return prev;
      });
      toast(t("fav.deleted"), "info");
    },
    [t, toast]
  );

  const value = useMemo<StoreCtx>(
    () => ({
      hydrated,
      favorites,
      isFavorite,
      toggleFavorite,
      preferences,
      savePreferences,
      resetPreferences,
      sessions,
      activeId,
      setActiveId,
      saveSession,
      deleteSession,
      customer,
      saveCustomer,
      clearCustomer,
    }),
    [hydrated, favorites, isFavorite, toggleFavorite, preferences, savePreferences, resetPreferences, sessions, activeId, setActiveId, saveSession, deleteSession, customer, saveCustomer, clearCustomer]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

/* ---------------- Hooks ---------------- */
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within Providers");
  return ctx;
}
export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within Providers");
  return ctx;
}
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within Providers");
  return ctx;
}
export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within Providers");
  return ctx;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LangProvider>
        <ToastProvider>
          <StoreProvider>{children}</StoreProvider>
        </ToastProvider>
      </LangProvider>
    </ThemeProvider>
  );
}
