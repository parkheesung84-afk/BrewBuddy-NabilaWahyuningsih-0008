"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { adminLandingPath, useAdminAuth } from "@/components/admin-auth";
import { Wordmark } from "@/components/wordmark";
import { useLang } from "@/components/providers";

/**
 * Melindungi halaman panel admin:
 * - tanpa sesi → diarahkan ke /admin/login
 * - Kasir hanya boleh mengakses /admin/menu; halaman admin lain diarahkan ke /admin/menu
 */
export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { hydrated, session } = useAdminAuth();
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLang();

  const isCashier = session?.role === "cashier";
  const cashierAllowed = pathname === "/admin/menu";

  useEffect(() => {
    if (!hydrated) return;
    if (!session) {
      router.replace("/admin/login");
      return;
    }
    if (session.role === "cashier" && !cashierAllowed) {
      router.replace(adminLandingPath("cashier"));
    }
  }, [hydrated, session, pathname, cashierAllowed, router]);

  if (!hydrated || !session || (isCashier && !cashierAllowed)) {
    return (
      <div className="grid min-h-dvh place-items-center bg-cream" role="status" aria-live="polite">
        <div className="flex flex-col items-center gap-4">
          <Wordmark />
          <span className="text-sm text-mocha">{t("common.loading")}</span>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
