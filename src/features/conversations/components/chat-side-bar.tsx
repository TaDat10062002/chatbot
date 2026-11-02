"use client";

import { useSideBar } from "@/src/context/sidebar";
import { ChatSidebarContent } from "@/src/components/shared/chat-sidebar-content";

export default function DesktopChatSidebar() {
  const { open } = useSideBar();

  return (
    <aside
      aria-label="Lịch sử trò chuyện"
      className={`hidden shrink-0 overflow-hidden border-r border-sidebar-border bg-sidebar transition-[width] duration-300 ease-out motion-reduce:transition-none md:block ${open ? "w-80" : "w-0 border-r-0"}`}
    >
      <div className="h-full w-80 shrink-0">
        <ChatSidebarContent showCollapseButton />
      </div>
    </aside>
  );
}
