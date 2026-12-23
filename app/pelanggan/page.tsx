import type { Metadata } from "next";
import { CustomerLogin } from "@/components/customer-login";

export const metadata: Metadata = {
  title: "Data Pelanggan",
  description: "Isi Nama dan No telepon setelah scan barcode untuk mulai menggunakan BrewBuddy.",
};

export default function CustomerLoginPage() {
  return <CustomerLogin />;
}
