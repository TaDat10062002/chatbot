import type { Conversation } from "@/src/features/chat/type";
import ConversationItem from "./conversation-item";

interface ConversationListProps {
  activeConversationId: string | null;
  conversations: Conversation[];
  onSelect: (id: string) => void;
}

export default function ConversationList({
  activeConversationId,
  conversations,
  onSelect,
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
                title={conversation.title}
              />
            </li>
          ))
        ) : (
          <li className="rounded-lg px-3 py-2 text-sm font-normal text-muted-foreground">
            Không có hội thoại nào
          </li>
        )}
      </ul>
    </>
  );
}
