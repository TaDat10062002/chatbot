"use client";

import { Button } from "@/components/ui/button";
import { PanelLeft } from "lucide-react";
import MobileChatSidebar from "../layout/mobile-chat-sidebar";
import { useSideBar } from "@/src/context/sidebar";

export default function ChatHeader({ title }: { title?: string }) {
  const { open, toggle } = useSideBar();

  return (
    <header className="flex h-[72px] shrink-0 items-center gap-2 border-b border-border px-3 md:px-5">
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
      <p className="text-sm font-medium text-foreground">{title}</p>
    </header>
  );
}
