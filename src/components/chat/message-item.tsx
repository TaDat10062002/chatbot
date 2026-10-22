import { Card } from "@/components/ui/card";
import { Bot } from "lucide-react";
import type { Message } from "@/src/features/chat/type";
import { cn } from "@/lib/utils";
import ChatError from "./chat-error";
import ChatLoading from "./chat-loading";

interface MessageItemProps {
  message: Message;
  onRetry: (messageId: string) => void;
}

export default function MessageItem({ message, onRetry }: MessageItemProps) {
  const isUser = message.role === "user";
  const errorMessage = message.error?.message;
  const isFailed = message.status === "failed";
  const isLoading =
    !isUser && message.status === "incomplete" && message.content === "";

  return (
    <div className={cn("flex gap-2.5", isUser ? "justify-end" : "items-start")}>
      {!isUser && (
        <span
          aria-hidden="true"
          className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15"
        >
          <Bot className="size-4" />
        </span>
      )}
      <Card
        className={cn(
          "max-w-[90%] break-words rounded-2xl border px-4 py-3 text-[15px] leading-7 [overflow-wrap:anywhere] sm:max-w-[76%]",
          isUser
            ? "rounded-br-md border-primary/15 bg-primary text-primary-foreground shadow-sm shadow-primary/15"
            : "rounded-tl-md border-primary/15 bg-primary/10 py-1 text-foreground ring-0",
        )}
      >
        {isLoading ? <ChatLoading showIcon={false} /> : message.content}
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
