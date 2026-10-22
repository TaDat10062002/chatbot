"use client";

import { Button } from "@/components/ui/button";
import { Bot, PanelLeft } from "lucide-react";
import MobileChatSidebar from "../layout/mobile-chat-sidebar";
import { useSideBar } from "@/src/context/sidebar";

export default function ChatHeader({ title }: { title?: string }) {
  const { open, toggle } = useSideBar();

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-border/70 bg-background/75 px-3 backdrop-blur-xl sm:px-5">
      <div className="flex items-center justify-center gap-2">
        <MobileChatSidebar />

        {!open && (
          <Button
            aria-label="Mở thanh bên"
            size="icon-sm"
            variant="ghost"
            className="hidden md:inline-flex"
            onClick={toggle}
          >
            <PanelLeft />
          </Button>
        )}
      </div>
      <div aria-hidden="true" className="hidden size-8 items-center justify-center rounded-xl bg-primary/10 text-primary sm:flex">
        <Bot className="size-4" />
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
