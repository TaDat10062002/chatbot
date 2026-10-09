import { Spinner, Surface } from "@heroui/react";

export default function ChatLoading() {
  return (
    <div className="flex justify-start" aria-live="polite">
      <Surface
        className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm text-default-500"
        variant="secondary"
      >
        <Spinner aria-label="AI đang trả lời" color="current" size="sm" />
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="size-2.5 animate-bounce rounded-full bg-current motion-reduce:animate-none" />
          <span className="size-2.5 animate-bounce rounded-full bg-current [animation-delay:-150ms] motion-reduce:animate-none" />
          <span className="size-2.5 animate-bounce rounded-full bg-current [animation-delay:-300ms] motion-reduce:animate-none" />
        </div>
      </Surface>
    </div>
  );
}
