import type { Conversation } from "@/src/features/chat/type";
import MessageList from "./message-list";

interface ActiveConversationPanelProps {
  conversation: Conversation;
  onRetry: (messageId: string) => void;
  onEdit: (messageId: string, content: string) => Promise<void>;
}

export default function ActiveConversationPanel({
  conversation,
  onRetry,
  onEdit,
}: ActiveConversationPanelProps) {
  return (
    <section
      aria-label="Khu vực trò chuyện"
      className="mx-auto w-full max-w-3xl px-4 sm:px-6"
    >
      <MessageList messages={conversation.messages} onRetry={onRetry} onEdit={onEdit} />
    </section>
  );
}
