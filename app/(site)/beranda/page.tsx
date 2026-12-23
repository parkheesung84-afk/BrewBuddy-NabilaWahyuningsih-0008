import type { Metadata } from "next";
import { HomeView } from "@/components/home-view";

export const metadata: Metadata = {
  title: "Beranda",
};

export default function BerandaPage() {
  return <HomeView />;
}
