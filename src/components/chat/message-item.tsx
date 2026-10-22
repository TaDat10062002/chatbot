import { Card } from "@/components/ui/card";
import { Bot } from "lucide-react";
import type { Message } from "@/src/features/chat/type";
import { cn } from "@/lib/utils";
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
      className={cn("flex gap-2.5", isUser ? "justify-end" : "items-start")}
    >
      {!isUser && (
        <span
          aria-hidden="true"
          className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15"
        >
          <Bot className="size-3.5" />
        </span>
      )}
      <Card
        className={cn(
          "max-w-[88%] break-words rounded-[1.35rem] border px-4 py-3 text-sm leading-relaxed shadow-sm [overflow-wrap:anywhere] sm:max-w-[76%]",
          isUser
            ? "rounded-br-md border-primary/15 bg-primary text-primary-foreground shadow-primary/10"
            : "rounded-tl-md border-primary/10 bg-card/85 text-foreground shadow-blue-900/5 backdrop-blur-sm",
        )}
      >
        {message.content}
      </Card>
      {isFailed && (
        <ChatError
          error={errorMessage ?? "Không thể tạo phản hồi. Vui lòng thử lại."}
          onRetry={() => onRetry(message.id)}
        />
      )}
    </div>
  );
}
