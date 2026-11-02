import type { ChatConversation } from "@/src/features/chat/types";
import MessageList from "@/src/features/messages/components/message-list";

interface ActiveConversationPanelProps {
  conversation: ChatConversation;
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
      className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8"
    >
      <MessageList messages={conversation.messages} onRetry={onRetry} onEdit={onEdit} />
    </section>
  );
}
