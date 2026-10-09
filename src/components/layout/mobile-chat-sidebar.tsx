"use client";

import { Drawer, useOverlayState } from "@heroui/react";
import { PanelLeft, X } from "lucide-react";
import { ChatSidebarContent } from "./chat-side-bar";

export default function MobileChatSidebar() {
  const drawer = useOverlayState();

  return (
    <Drawer state={drawer}>
      <Drawer.Trigger
        aria-label="Mở lịch sử trò chuyện"
        className="flex size-9 items-center justify-center rounded-medium text-foreground transition-colors hover:bg-default-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus md:hidden"
      >
        <PanelLeft />
      </Drawer.Trigger>
      <Drawer.Backdrop>
        <Drawer.Content placement="left" className="w-65 max-w-[85vw] p-0">
          <Drawer.Dialog aria-label="Lịch sử trò chuyện" className="h-dvh">
            <div className="relative h-full">
              <Drawer.CloseTrigger
                aria-label="Đóng lịch sử trò chuyện"
                className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-medium text-foreground transition-colors hover:bg-default-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <X />
              </Drawer.CloseTrigger>
              <ChatSidebarContent onConversationSelect={drawer.close} />
            </div>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  );
}
