import type { Message } from "@/src/features/chat/type";
import MessageItem from "./message-item";

interface MessageListProps {
  messages: Message[];
  onRetry: (messageId: string) => void;
}

export default function MessageList({ messages, onRetry }: MessageListProps) {
  return (
    <div className="flex flex-col gap-6 py-8 sm:gap-7 sm:py-10">
      {messages.map((message, index) => {
        const retryMessageId =
          message.role === "assistant" && message.status === "failed"
            ? messages
                .slice(0, index)
                .reverse()
                .find((previousMessage) => previousMessage.role === "user")?.id
            : undefined;

        return (
          <MessageItem
            key={message.id}
            message={message}
            onRetry={onRetry}
            retryMessageId={retryMessageId}
          />
        );
      })}
    </div>
  );
}
