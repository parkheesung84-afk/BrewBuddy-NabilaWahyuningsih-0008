import type { Metadata } from "next";
import { AdminAuthProvider } from "@/components/admin-auth";

export const metadata: Metadata = {
  title: {
    default: "Admin",
    template: "%s · Admin BrewBuddy",
  },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <AdminAuthProvider>{children}</AdminAuthProvider>;
}
