import { Suspense } from "react";
import type { Metadata } from "next";
import { ChatView } from "@/components/chat-view";

export const metadata: Metadata = {
  title: "Chat BrewBuddy",
};

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="mx-auto min-h-[60vh] max-w-7xl px-4 py-10 text-sm text-mocha">Memuat chat…</div>}>
      <ChatView />
    </Suspense>
  );
}
