import type { Metadata } from "next";
import { LogEvalView } from "@/components/log-eval-view";

export const metadata: Metadata = { title: "Log & Evaluasi AI" };

export default function AdminLogEvalPage() {
  return <LogEvalView />;
}
