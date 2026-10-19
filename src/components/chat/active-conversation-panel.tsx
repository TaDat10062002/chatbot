import type { Conversation } from "@/src/features/chat/type";
import ChatComposer from "./chat-composer";
import MessageList from "./message-list";
import { useRef } from "react";

interface ActiveConversationPanelProps {
  conversation: Conversation;
  onRetry: (messageId: string) => void;
}

export default function ActiveConversationPanel({
  conversation,
  onRetry,
}: ActiveConversationPanelProps) {
  const shouldScrollAfterSendRef = useRef(false);

  return (
    <section
      aria-label="Khu vực trò chuyện"
      className="mx-auto flex min-h-0 w-full max-w-[800px] flex-1 flex-col px-6 pb-6"
    >
      <MessageList
        conversationId={conversation.id}
        messages={conversation.messages}
        onRetry={onRetry}
        shouldScrollAfterSendRef={shouldScrollAfterSendRef}
      />
      <div className="shrink-0 pt-4">
        <ChatComposer
          onBeforeSend={() => {
            shouldScrollAfterSendRef.current = true;
          }}
        />
      </div>
    </section>
  );
}
