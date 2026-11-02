"use client";

import { useCallback, useEffect, type UIEvent } from "react";
import { Button } from "@/src/components/ui/button";
import { Bot, PanelLeft, SquarePen } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useSideBar } from "@/src/context/sidebar";
import { useChat } from "@/src/features/chat/hooks/use-chat";
import { useConversationHistory } from "@/src/features/conversations/hooks/use-conversation-history";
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
  const { handleCreate, handleSelect } = useChat();
  const {
    activeConversationId, conversations, listStatus, listError,
    hasMore, loadPage, refresh, rename, remove,
  } = useConversationHistory();
  const selectedConversationId = params.id ?? activeConversationId;

  useEffect(() => { void loadPage(true); }, [loadPage]);

  const handleConversationSelect = useCallback(
    (id: string): void => {
      void handleSelect({ id }).catch(() => undefined);
      router.push(`/chat/${id}`);
      onConversationSelect?.();
    },
    [handleSelect, onConversationSelect, router],
  );

  const handleCreateConversation = useCallback((): void => {
    handleCreate();
    onConversationSelect?.();
  }, [handleCreate, onConversationSelect]);

  const handleScroll = (event: UIEvent<HTMLElement>) => {
    const node = event.currentTarget;
    if (node.scrollHeight - node.scrollTop - node.clientHeight < 120) {
      void loadPage(false);
    }
  };

  return (
    <div className="flex h-full flex-col gap-5 p-3 sm:p-4">
      <div className="flex items-center justify-between gap-2 px-1">
        <Link
          className="flex min-w-0 items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-semibold tracking-tight text-foreground transition-colors hover:bg-sidebar-accent"
          href="/"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Bot aria-hidden="true" className="size-4" />
          </span>
          <span className="truncate">
            AI{" "}
            <span className="font-normal text-muted-foreground">Assistant</span>
          </span>
        </Link>

        {showCollapseButton && open && (
          <Button
            aria-label="Thu gọn thanh bên"
            onClick={toggle}
            className="size-9"
            size="icon"
            variant="ghost"
          >
            <PanelLeft />
          </Button>
        )}
      </div>

      <nav aria-label="Lịch sử chat" className="min-h-0 flex-1 overflow-y-auto" onScroll={handleScroll}>
        <Button
          className="h-10 w-full justify-start rounded-lg bg-primary px-3 font-medium text-primary-foreground shadow-none hover:bg-primary/90"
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
          onRename={rename}
          onDelete={remove}
          isLoading={listStatus === "loading"}
        />
        {listStatus === "loading" && <p className="px-3 py-2 text-xs text-muted-foreground" role="status">Đang tải hội thoại...</p>}
        {listError && <p className="px-3 py-2 text-xs text-destructive" role="alert">{listError}</p>}
        {listError && <Button className="mt-2 w-full" onClick={() => void (listStatus === "error" ? loadPage(true) : refresh())} variant="ghost">Thử lại</Button>}
        {listStatus === "loaded" && hasMore && <Button className="mt-2 w-full" onClick={() => void loadPage(false)} variant="ghost">Tải thêm hội thoại</Button>}
      </nav>
    </div>
  );
}

export default function DesktopChatSidebar() {
  const { open } = useSideBar();

  return (
    <aside
      aria-label="Lịch sử trò chuyện"
      className={`hidden shrink-0 overflow-hidden border-r border-sidebar-border bg-sidebar transition-[width] duration-300 ease-out motion-reduce:transition-none md:block ${open ? "w-64" : "w-0 border-r-0"}`}
    >
      <div className="h-full w-64 shrink-0">
        <ChatSidebarContent showCollapseButton />
      </div>
    </aside>
  );
}
