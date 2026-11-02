"use client";

import { useState } from "react";
import { PanelLeft, X } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/src/components/ui/sheet";
import { ChatSidebarContent } from "@/src/components/shared/chat-sidebar-content";

export default function MobileChatSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          aria-label="Mở lịch sử trò chuyện"
          className="size-10 md:hidden"
          size="icon"
          variant="ghost"
        >
          <PanelLeft />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="max-w-[88vw] border-r border-sidebar-border bg-sidebar p-0 data-[side=left]:w-80"
        showCloseButton={false}
      >
        <SheetTitle className="sr-only">Lịch sử trò chuyện</SheetTitle>
        <div className="relative h-full">
          <SheetClose asChild>
            <Button
              aria-label="Đóng lịch sử trò chuyện"
              className="absolute top-3 right-3 z-10 size-10"
              size="icon"
              variant="ghost"
            >
              <X />
            </Button>
          </SheetClose>
          <ChatSidebarContent onConversationSelect={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
