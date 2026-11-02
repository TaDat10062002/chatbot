import type { Message } from "@/src/features/messages/types";
import MessageItem from "./message-item";

interface MessageListProps {
  messages: Message[];
  onRetry: (messageId: string) => void;
  onEdit: (messageId: string, content: string) => Promise<void>;
}

export default function MessageList({ messages, onRetry, onEdit }: MessageListProps) {
  const hasActiveResponse = messages.some((message) => message.role === "assistant" && message.status === "streaming");
  return (
    <div className="flex flex-col gap-8 py-8 sm:gap-10 sm:py-10">
      {messages.map((message, index) => {
        const editable = !hasActiveResponse && message.role === "user" &&
          messages[index + 1]?.role === "assistant" &&
          messages[index + 1]?.status === "completed";

        return (
          <MessageItem
            key={message.id}
            message={message}
            onRetry={onRetry}
            onEdit={onEdit}
            editable={editable}
          />
        );
      })}
    </div>
  );
}
