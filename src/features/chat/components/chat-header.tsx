"use client";

import { Button } from "@/src/components/ui/button";
import { PanelLeft, Sparkles } from "lucide-react";
import MobileChatSidebar from "@/src/features/conversations/components/mobile-chat-sidebar";
import { useSideBar } from "@/src/context/sidebar";

export default function ChatHeader({ title }: { title?: string }) {
  const { open, toggle } = useSideBar();

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background px-3 sm:px-5">
      <div className="flex items-center justify-center gap-2">
        <MobileChatSidebar />

        {!open && (
          <Button
            aria-label="Mở thanh bên"
            className="hidden size-10 md:inline-flex"
            size="icon"
            variant="ghost"
            onClick={toggle}
          >
            <PanelLeft />
          </Button>
        )}
      </div>
      <div
        aria-hidden="true"
        className="hidden size-8 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15 sm:flex"
      >
        <Sparkles className="size-4" />
      </div>
      <div className="min-w-0 leading-tight">
        <p className="truncate text-sm font-semibold text-foreground">
          {title ?? "Trò chuyện mới"}
        </p>
        <p className="mt-0.5 hidden text-xs text-muted-foreground sm:block">
          AI Assistant
        </p>
      </div>
    </header>
  );
}
