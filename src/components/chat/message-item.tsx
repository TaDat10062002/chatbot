import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Astroid, CircleAlert, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Message } from "@/src/features/chat/type";
import ChatLoading from "./chat-loading";

interface MessageItemProps {
  message: Message;
  onRetry: (messageId: string) => void;
  retryMessageId?: string;
}

export default function MessageItem({
  message,
  onRetry,
  retryMessageId,
}: MessageItemProps) {
  const isUser = message.role === "user";
  const isFailed = !isUser && message.status === "failed";
  const isLoading =
    !isFailed &&
    !isUser &&
    message.status === "incomplete" &&
    message.content === "";

  const assistantContent = isFailed ? (
    <div
      aria-live="assertive"
      className="flex items-center gap-2 text-sm leading-6 text-destructive"
      role="status"
    >
      <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
      <span>Không thể tạo phản hồi.</span>
    </div>
  ) : isLoading ? (
    <ChatLoading showIcon={false} />
  ) : (
    message.content
  );

  return (
    <div className={cn("flex gap-2.5", isUser ? "justify-end" : "items-start")}>
      {!isUser && (
        <span
          aria-hidden="true"
          className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15"
        >
          <Astroid className="size-4" />
        </span>
      )}

      <div className="flex min-w-0 max-w-[90%] flex-col items-start gap-1.5 sm:max-w-[76%]">
        <Card
          className={cn(
            "w-fit max-w-full break-words rounded-2xl border px-4 py-3 text-[15px] leading-7 [overflow-wrap:anywhere]",
            isUser
              ? "rounded-br-md border-primary/15 bg-primary text-primary-foreground shadow-sm shadow-primary/15"
              : isFailed
                ? "rounded-tl-md border-destructive/25 bg-destructive/5 py-2 text-destructive ring-0"
                : "rounded-tl-md border-primary/15 bg-primary/10 py-1 text-foreground ring-0",
          )}
        >
          {isUser ? message.content : assistantContent}
        </Card>

        {isFailed && retryMessageId && (
          <Button
            aria-label="Thử lại"
            className="text-muted-foreground ml-auto"
            onClick={() => onRetry(retryMessageId)}
            size="icon-xs"
            title="Thử lại"
            variant="ghost"
          >
            <RotateCcw aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  );
}
