import { AdminGuard } from "@/components/admin-guard";
import { AdminShell } from "@/components/admin-view";

export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminGuard>
      <AdminShell>{children}</AdminShell>
    </AdminGuard>
  );
}
