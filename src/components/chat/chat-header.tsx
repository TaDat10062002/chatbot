"use client";

import { Button } from "@heroui/react";
import { PanelLeft } from "lucide-react";
import MobileChatSidebar from "../layout/mobile-chat-sidebar";
import { useSideBar } from "@/src/context/sidebar";

export default function ChatHeader({ title }: { title?: string }) {
  const { open, toggle } = useSideBar();

  return (
    <header className="flex h-18 shrink-0 items-center gap-2 border-default-200 px-3 md:px-5">
      <div className="flex justify-center items-center gap-2">
        <MobileChatSidebar />

        {!open && (
          <Button
            isIconOnly
            aria-label="Mở thanh bên"
            size="sm"
            variant="tertiary"
            className="hidden md:inline-flex"
            onPress={toggle}
          >
            <PanelLeft />
          </Button>
        )}
      </div>
      <p className="text-sm font-medium text-foreground">{title}</p>
    </header>
  );
}
