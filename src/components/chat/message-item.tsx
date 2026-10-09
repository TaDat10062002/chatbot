import { Surface } from "@heroui/react";
import type { Message } from "@/src/features/chat/type";
import { cn } from "@/src/libs/utill";

interface MessageItemProps {
  message: Message;
}

export default function MessageItem({ message }: MessageItemProps) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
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
    </div>
  );
}
