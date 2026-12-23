import type { Metadata } from "next";
import { FavoritesView } from "@/components/favorites-view";

export const metadata: Metadata = {
  title: "Favorit & Riwayat",
};

export default function FavoritesPage() {
  return <FavoritesView />;
}
