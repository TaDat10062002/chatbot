import { Surface } from "@heroui/react";
import type { Message } from "@/src/features/chat/type";
import { cn } from "@/src/libs/utill";
import ChatError from "./chat-error";

interface MessageItemProps {
  message: Message;
  onRetry: (messageId: string) => void;
}

export default function MessageItem({ message, onRetry }: MessageItemProps) {
  const isUser = message.role === "user";
  const errorMessage = message.error?.message;
  const isFailed = message.status === "failed";

  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        isUser ? "items-end" : "items-start",
      )}
    >
      <Surface
        className={cn(
          "max-w-[85%] break-words rounded-2xl px-4 py-3 text-sm leading-relaxed [overflow-wrap:anywhere] sm:max-w-[70%]",
          isUser
            ? "bg-accent text-accent-foreground"
            : "bg-surface-secondary text-foreground",
        )}
        variant={isUser ? "default" : "secondary"}
      >
        {message.content}
      </Surface>
      {isFailed && (
        <ChatError
          error={errorMessage ?? "Không thể tạo phản hồi. Vui lòng thử lại."}
          onRetry={() => onRetry(message.id)}
        />
      )}
    </div>
  );
}
