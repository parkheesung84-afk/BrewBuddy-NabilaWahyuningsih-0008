import type { Metadata } from "next";
import { CustomerLogin } from "@/components/customer-login";

export const metadata: Metadata = {
  title: "Masuk Pelanggan",
  description: "Halaman awal BrewBuddy — isi Nama dan No telepon atau lanjut tanpa login untuk melihat menu.",
};

/** Tampilan utama saat membuka link: halaman login pelanggan. */
export default function RootPage() {
  return <CustomerLogin />;
}
