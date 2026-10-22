import type { Conversation } from "@/src/features/chat/type";
import MessageList from "./message-list";

interface ActiveConversationPanelProps {
  conversation: Conversation;
  onRetry: (messageId: string) => void;
}

export default function ActiveConversationPanel({
  conversation,
  onRetry,
}: ActiveConversationPanelProps) {
  return (
    <section
      aria-label="Khu vực trò chuyện"
      className="mx-auto w-full max-w-3xl px-4 sm:px-6"
    >
      <MessageList messages={conversation.messages} onRetry={onRetry} />
    </section>
  );
}
