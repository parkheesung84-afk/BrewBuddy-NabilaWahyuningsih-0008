/**
 * Konfigurasi URL publik untuk QR & akses perangkat lain.
 * NEXT_PUBLIC_SITE_URL diisi di .env.local (IP LAN laptop + port 3000).
 * Jika tidak diisi, fallback ke localhost (hanya bisa dibuka di perangkat ini).
 */
export const PUBLIC_SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export const LOCAL_SITE_URL = "http://localhost:3000";

/** URL yang dianggap berasal dari BrewBuddy lokal (localhost / IP LAN / port 3000). */
export function isLocalBrewBuddyUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    if (u.protocol !== "http:" && u.protocol !== "https:") return false;
    const host = u.hostname.toLowerCase();
    if (host === "localhost" || host === "127.0.0.1" || host === "0.0.0.0") return true;
    if (u.port === "3000") return true;
    try {
      return u.origin === new URL(PUBLIC_SITE_URL).origin;
    } catch {
      return false;
    }
  } catch {
    return false;
  }
}

/** Validasi tautan hasil scan QR: hanya http/https yang diizinkan. */
export function normalizeScannedUrl(raw: string): string | null {
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    return u.toString();
  } catch {
    return null;
  }
}
