import type { Metadata } from "next";
import { MenuManager } from "@/components/menu-manager";

export const metadata: Metadata = { title: "Kelola Menu" };

export default function AdminMenuPage() {
  return <MenuManager />;
}
