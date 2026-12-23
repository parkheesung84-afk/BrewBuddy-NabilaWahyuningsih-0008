import type { Metadata } from "next";
import { ScanView } from "@/components/scan-view";

export const metadata: Metadata = {
  title: "Scanner QR",
  description: "Scan kode QR BrewBuddy dengan kamera perangkat ini.",
};

export default function ScanPage() {
  return <ScanView />;
}
