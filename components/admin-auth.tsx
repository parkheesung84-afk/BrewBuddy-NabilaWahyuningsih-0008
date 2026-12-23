"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { readJson, writeJson } from "@/lib/utils";

export type AdminRole = "marketing" | "manager" | "cashier";

export interface AdminSession {
  name: string;
  role: AdminRole;
  loggedInAt: string;
}

export type AdminLoginError = "name" | "password" | "invalid";
type LoginResult = { ok: true; role: AdminRole } | { ok: false; error: AdminLoginError };

/** Password panel admin: 1122 Store Leader, 2233 Manajer, 3344 Kasir. */
export const ADMIN_PASSWORDS: Record<AdminRole, string> = {
  marketing: "1122",
  manager: "2233",
  cashier: "3344",
};

/** Halaman awal panel sesuai peran setelah login. */
export function adminLandingPath(role: AdminRole): string {
  return role === "cashier" ? "/admin/menu" : "/admin";
}

const STORAGE_KEY = "brewbuddy:adminSession";

interface AdminAuthContextValue {
  hydrated: boolean;
  session: AdminSession | null;
  login: (name: string, password: string) => LoginResult;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [session, setSession] = useState<AdminSession | null>(null);

  // Muat sesi admin yang tersimpan di perangkat
  useEffect(() => {
    const stored = readJson<AdminSession | null>(STORAGE_KEY, null);
    if (stored && stored.name && (stored.role === "marketing" || stored.role === "manager" || stored.role === "cashier")) {
      setSession(stored);
    }
    setHydrated(true);
  }, []);

  const login = useCallback((name: string, password: string): LoginResult => {
    const cleanName = name.trim();
    const cleanPassword = password.trim();

    if (!cleanName) return { ok: false, error: "name" };
    if (!cleanPassword) return { ok: false, error: "password" };

    let role: AdminRole | null = null;
    if (cleanPassword === ADMIN_PASSWORDS.marketing) role = "marketing";
    else if (cleanPassword === ADMIN_PASSWORDS.manager) role = "manager";
    else if (cleanPassword === ADMIN_PASSWORDS.cashier) role = "cashier";
    if (!role) return { ok: false, error: "invalid" };

    const next: AdminSession = {
      name: cleanName,
      role,
      loggedInAt: new Date().toISOString(),
    };
    setSession(next);
    writeJson(STORAGE_KEY, next);
    return { ok: true, role };
  }, []);

  const logout = useCallback(() => {
    setSession(null);
    writeJson(STORAGE_KEY, null);
  }, []);

  const value = useMemo<AdminAuthContextValue>(
    () => ({ hydrated, session, login, logout }),
    [hydrated, session, login, logout]
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
}
