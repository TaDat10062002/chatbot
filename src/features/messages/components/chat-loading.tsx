import { Sparkles } from "lucide-react";

interface ChatLoadingProps {
  showIcon?: boolean;
}

export default function ChatLoading({
  showIcon = true,
}: ChatLoadingProps) {
  return (
    <div
      className="flex min-h-11 items-center gap-3 py-1 text-sm"
      aria-live="polite"
      role="status"
    >
      {showIcon && (
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15"
        >
          <Sparkles className="size-4" />
        </span>
      )}

      <span className="flex min-w-0 flex-col gap-2 py-0.5">
        <span className="w-fit animate-[shimmer_2s_linear_infinite] bg-linear-to-r from-muted-foreground via-primary to-muted-foreground bg-[length:200%_100%] bg-clip-text font-medium text-transparent motion-reduce:animate-none motion-reduce:bg-none motion-reduce:text-muted-foreground">
          Đang suy nghĩ
        </span>
        <span
          aria-hidden="true"
          className="block h-1.5 w-28 overflow-hidden rounded-full bg-primary/10"
        >
          <span className="block h-full w-full animate-[shimmer_1.8s_linear_infinite] bg-linear-to-r from-transparent via-primary/60 to-transparent bg-[length:200%_100%] motion-reduce:animate-none motion-reduce:bg-primary/40" />
        </span>
      </span>
    </div>
  );
}
