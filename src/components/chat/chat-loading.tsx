import { Bot } from "lucide-react";

export default function ChatLoading() {
  return (
    <div
      className="flex items-center gap-2 px-1 py-1 text-xs"
      aria-live="polite"
      role="status"
    >
      <span
        aria-hidden="true"
        className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15"
      >
        <Bot className="size-3" />
      </span>

      <span className="bg-gradient-to-r from-primary/60 via-primary to-primary/60 bg-[length:200%_100%] bg-clip-text font-medium text-transparent animate-[shimmer_1.8s_ease-in-out_infinite] motion-reduce:animate-none">
        Thinking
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
