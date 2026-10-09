import type { Conversation } from "@/src/features/chat/type";
import ChatComposer from "./chat-composer";
import MessageList from "./message-list";

interface ActiveConversationPanelProps {
  conversation: Conversation;
  onRetry: () => void;
}

export default function ActiveConversationPanel({
  conversation,
  onRetry,
}: ActiveConversationPanelProps) {
  return (
    <section
      aria-label="Khu vực trò chuyện"
      className="mx-auto flex min-h-0 w-full max-w-[800px] flex-1 flex-col px-6 pb-6"
    >
      <MessageList
        conversationId={conversation.id}
        error={conversation.error}
        messages={conversation.messages}
        status={conversation.status}
        onRetry={onRetry}
      />
      <div className="shrink-0 pt-4">
        <ChatComposer status={conversation.status} />
      </div>
    </section>
  );
}
