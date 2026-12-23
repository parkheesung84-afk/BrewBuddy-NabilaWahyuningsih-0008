import type { Metadata } from "next";
import { CatalogView } from "@/components/catalog-view";

export const metadata: Metadata = {
  title: "Katalog Menu",
};

export default function CatalogPage() {
  return <CatalogView />;
}
