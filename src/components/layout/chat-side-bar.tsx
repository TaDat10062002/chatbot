"use client";

import { useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Bot, PanelLeft, SquarePen } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useSideBar } from "@/src/context/sidebar";
import { useChat } from "@/src/features/chat/hook/use-chat";
import ConversationList from "./conversation-list";

interface ChatSidebarContentProps {
  onConversationSelect?: () => void;
  showCollapseButton?: boolean;
}

export function ChatSidebarContent({
  onConversationSelect,
  showCollapseButton = false,
}: ChatSidebarContentProps) {
  const { open, toggle } = useSideBar();
  const params = useParams<{ id?: string }>();
  const router = useRouter();
  const { activeConversationId, conversations, handleCreate, handleSelect } =
    useChat();
  const selectedConversationId = params.id ?? activeConversationId;

  const handleConversationSelect = useCallback(
    (id: string): void => {
      handleSelect({ id });
      router.push(`/chat/${id}`);
      onConversationSelect?.();
    },
    [handleSelect, onConversationSelect, router],
  );

  const handleCreateConversation = useCallback((): void => {
    handleCreate();
    router.push("/");
    onConversationSelect?.();
  }, [handleCreate, onConversationSelect, router]);

  return (
    <div className="flex h-full flex-col gap-5 p-3 sm:p-4">
      <div className="flex items-center justify-between gap-2 px-1">
        <Link
          className="flex min-w-0 items-center gap-2.5 rounded-xl px-2 py-1.5 text-sm font-semibold tracking-tight text-foreground transition-colors hover:bg-sidebar-accent/70"
          href="/"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/20">
            <Bot aria-hidden="true" className="size-4" />
          </span>
          <span className="truncate">
            AI <span className="font-normal text-muted-foreground">Assistant</span>
          </span>
        </Link>

        {showCollapseButton && open && (
          <Button
            aria-label="Thu gọn thanh bên"
            onClick={toggle}
            size="icon-sm"
            variant="ghost"
          >
            <PanelLeft />
          </Button>
        )}
      </div>

      <nav aria-label="Lịch sử chat" className="min-h-0 flex-1 overflow-y-auto">
        <Button
          className="h-10 w-full justify-start rounded-xl bg-primary px-3 font-medium text-primary-foreground shadow-sm shadow-primary/15 hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20"
          onClick={handleCreateConversation}
          variant="default"
        >
          <SquarePen />
          Chat mới
        </Button>
        <ConversationList
          activeConversationId={selectedConversationId}
          conversations={conversations}
          onSelect={handleConversationSelect}
        />
      </nav>
      <p className="px-2 text-[11px] leading-4 text-muted-foreground/80">
        Lịch sử được lưu trên thiết bị này.
      </p>
    </div>
  );
}

export default function DesktopChatSidebar() {
  const { open } = useSideBar();

  return (
    <aside
      aria-label="Lịch sử trò chuyện"
      className={`hidden shrink-0 overflow-hidden border-r border-sidebar-border/70 bg-sidebar/90 shadow-[8px_0_30px_-24px_color-mix(in_oklch,var(--primary)_25%,transparent)] backdrop-blur-xl transition-[width] duration-300 ease-out md:block ${open ? "w-72" : "w-0 border-r-0"}`}
    >
      <div className="h-full w-72 shrink-0">
        <ChatSidebarContent showCollapseButton />
      </div>
    </aside>
  );
}
