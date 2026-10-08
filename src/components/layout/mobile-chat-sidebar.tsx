"use client";

import { Drawer } from "@heroui/react";
import { PanelLeft } from "lucide-react";
import { ChatSidebarContent } from "./chat-side-bar";

export default function MobileChatSidebar() {
  return (
    <Drawer>
      <Drawer.Trigger
        aria-label="Mở lịch sử trò chuyện"
        className=" md:hidden size-9 items-center justify-center rounded-medium text-foreground transition-colors hover:bg-default-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <PanelLeft />
      </Drawer.Trigger>
      <Drawer.Backdrop>
        <Drawer.Content placement="left" className="w-65 max-w-[85vw]">
          <Drawer.Dialog aria-label="Lịch sử trò chuyện" className="h-dvh">
            <ChatSidebarContent />
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  );
}
