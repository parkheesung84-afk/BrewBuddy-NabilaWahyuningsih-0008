import type { Metadata } from "next";
import { QrView } from "@/components/qr-view";

export const metadata: Metadata = {
  title: "Scan QR",
  description: "Scan kode QR untuk membuka BrewBuddy di HP atau perangkat lain di jaringan lokal.",
};

export default function QrPage() {
  return <QrView />;
}
