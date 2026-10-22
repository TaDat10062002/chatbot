import { Bot } from "lucide-react";

interface ChatLoadingProps {
  showIcon?: boolean;
}

export default function ChatLoading({
  showIcon = true,
}: ChatLoadingProps) {
  return (
    <div
      className="flex items-center gap-2 px-1 py-1 text-xs"
      aria-live="polite"
      role="status"
    >
      {showIcon && (
        <span
          aria-hidden="true"
          className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15"
        >
          <Bot className="size-3" />
        </span>
      )}

      <span className="font-medium text-primary/80">
        Đang suy nghĩ
      </span>
      <span className="flex items-center gap-0.5" aria-hidden="true">
        <span className="size-1 animate-bounce rounded-full bg-primary/70 [animation-delay:0ms] [animation-duration:900ms] motion-reduce:animate-none" />
        <span className="size-1 animate-bounce rounded-full bg-primary/70 [animation-delay:150ms] [animation-duration:900ms] motion-reduce:animate-none" />
        <span className="size-1 animate-bounce rounded-full bg-primary/70 [animation-delay:300ms] [animation-duration:900ms] motion-reduce:animate-none" />
      </span>
      <span className="sr-only">AI đang suy nghĩ và streaming phản hồi</span>
    </div>
  );
}
