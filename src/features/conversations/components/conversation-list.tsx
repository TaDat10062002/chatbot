import type { Conversation } from "@/src/features/conversations/types";
import { Skeleton } from "@/src/components/ui/skeleton";
import ConversationItem from "./conversation-item";

interface ConversationListProps {
  activeConversationId: string | null;
  conversations: Conversation[];
  onSelect: (id: string) => void;
  onRename: (id: string, title: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  isLoading?: boolean;
  showEmpty?: boolean;
}

export default function ConversationList({
  activeConversationId,
  conversations,
  onSelect,
  onRename,
  onDelete,
  isLoading = false,
  showEmpty = false,
}: ConversationListProps) {
  return (
    <>
      <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        Gần đây
      </p>
      {isLoading && <p className="sr-only" role="status">Đang tải hội thoại...</p>}
      <ul className="space-y-1">
        {isLoading ? (
          Array.from({ length: 6 }, (_, index) => (
            <li key={index} className="flex h-9 items-center gap-3 rounded-lg px-3" aria-hidden="true">
              <Skeleton className={`sidebar-skeleton h-3.5 ${index % 3 === 0 ? "w-3/4" : index % 3 === 1 ? "w-1/2" : "w-2/3"}`} />
              <Skeleton className="sidebar-skeleton ml-auto size-5 shrink-0 rounded-md" />
            </li>
          ))
        ) : conversations.length > 0 ? (
          conversations.map((conversation) => (
            <li key={conversation.id}>
              <ConversationItem
                id={conversation.id}
                isSelected={activeConversationId === conversation.id}
                onSelect={onSelect}
                onRename={onRename}
                onDelete={onDelete}
                title={conversation.title}
              />
            </li>
          ))
        ) : showEmpty ? (
          <li className="rounded-lg px-3 py-2 text-sm font-normal text-muted-foreground">
            Không có hội thoại nào
          </li>
        ) : null}
      </ul>
    </>
  );
}
