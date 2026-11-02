import type { Conversation } from "@/src/features/conversations/types";
import ConversationItem from "./conversation-item";

interface ConversationListProps {
  activeConversationId: string | null;
  conversations: Conversation[];
  onSelect: (id: string) => void;
  onRename: (id: string, title: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  isLoading?: boolean;
}

export default function ConversationList({
  activeConversationId,
  conversations,
  onSelect,
  onRename,
  onDelete,
  isLoading = false,
}: ConversationListProps) {
  return (
    <>
      <p className="mt-5 px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        Gần đây
      </p>
      <ul className="space-y-1">
        {conversations.length > 0 ? (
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
        ) : !isLoading ? (
          <li className="rounded-lg px-3 py-2 text-sm font-normal text-muted-foreground">
            Không có hội thoại nào
          </li>
        ) : null}
      </ul>
    </>
  );
}
