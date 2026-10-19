import { Spinner, Surface } from "@heroui/react";

export default function ChatLoading() {
  return (
    <div className="flex justify-start" aria-live="polite" role="status">
      <Surface
        className="flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs text-default-500 shadow-sm"
        variant="secondary"
      >
        <Spinner aria-hidden="true" color="current" size="sm" />
        <span>Đang soạn phản hồi</span>
        <div className="flex items-center gap-0.5" aria-hidden="true">
          <span className="size-1.5 animate-bounce rounded-full bg-current [animation-duration:900ms] motion-reduce:animate-none" />
          <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:150ms] [animation-duration:900ms] motion-reduce:animate-none" />
          <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:300ms] [animation-duration:900ms] motion-reduce:animate-none" />
        </div>
      </Surface>
    </div>
  );
}
