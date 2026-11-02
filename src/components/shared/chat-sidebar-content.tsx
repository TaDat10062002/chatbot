"use client";

import { useCallback, useEffect, type UIEvent } from "react";
import { Button } from "@/src/components/ui/button";
import { PanelLeft, Sparkles, SquarePen } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useSideBar } from "@/src/context/sidebar";
import { useChat } from "@/src/features/chat/hooks/use-chat";
import { useConversationHistory } from "@/src/features/conversations/hooks/use-conversation-history";
import ConversationList from "@/src/features/conversations/components/conversation-list";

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
    activeConversationId, conversations, listStatus, listError, listPagesLoaded,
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
            <Sparkles aria-hidden="true" className="size-4" />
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

      <Button
        className="h-10 w-full justify-start rounded-lg bg-primary px-3 font-medium text-primary-foreground shadow-none hover:bg-primary/90"
        onClick={handleCreateConversation}
        variant="default"
      >
        <SquarePen />
        Chat mới
      </Button>

      <nav aria-label="Lịch sử chat" className="sidebar-scrollbar-hidden min-h-0 flex-1 overflow-y-auto" onScroll={handleScroll}>
        <ConversationList
          activeConversationId={selectedConversationId}
          conversations={conversations}
          onSelect={handleConversationSelect}
          onRename={rename}
          onDelete={remove}
          isLoading={listStatus === "loading" && listPagesLoaded === 0}
          showEmpty={listStatus === "loaded"}
        />
        {listStatus === "loading" && listPagesLoaded > 0 && <p className="px-3 py-2 text-xs text-muted-foreground" role="status">Đang tải thêm hội thoại...</p>}
        {listError && <p className="px-3 py-2 text-xs text-destructive" role="alert">{listError}</p>}
        {listError && <Button className="mt-2 w-full" onClick={() => void (listStatus === "error" ? loadPage(listPagesLoaded === 0) : refresh())} variant="ghost">Thử lại</Button>}
        {listStatus === "loaded" && hasMore && <Button className="mt-2 w-full" onClick={() => void loadPage(false)} variant="ghost">Tải thêm hội thoại</Button>}
      </nav>
    </div>
  );
}
