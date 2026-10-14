"use client";

import { useCallback } from "react";
import { Button } from "@heroui/react";
import { PanelLeft, SquarePen } from "lucide-react";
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
    <div className="flex h-full flex-col sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          className="mx-2 text-lg font-semibold tracking-tight text-foreground transition-colors hover:text-muted"
          href="/"
        >
          AI <span className="font-normal text-muted">Assistant</span>
        </Link>

        {showCollapseButton && open && (
          <Button
            aria-label="Thu gọn thanh bên"
            isIconOnly
            onPress={toggle}
            size="sm"
            variant="tertiary"
          >
            <PanelLeft />
          </Button>
        )}
      </div>

      <nav
        aria-label="Lịch sử chat"
        className="mt-6 min-h-0 flex-1 overflow-y-auto"
      >
        <Button
          className="flex justify-start rounded-md p-2 font-normal"
          fullWidth
          onPress={handleCreateConversation}
          variant="ghost"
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
      <p className="px-2 pt-3 text-xs text-default-400">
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
      className={`hidden shrink-0 overflow-hidden border-r border-default-200 bg-background transition-[width] duration-200 ease-out md:block ${open ? "w-65" : "w-0 border-r-0"}`}
    >
      <div className="h-full w-65 shrink-0">
        <ChatSidebarContent showCollapseButton />
      </div>
    </aside>
  );
}
