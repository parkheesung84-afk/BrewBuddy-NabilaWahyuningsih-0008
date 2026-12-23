import type { Metadata } from "next";
import { FaqManager } from "@/components/faq-manager";

export const metadata: Metadata = { title: "Kelola FAQ" };

export default function AdminFaqPage() {
  return <FaqManager />;
}
