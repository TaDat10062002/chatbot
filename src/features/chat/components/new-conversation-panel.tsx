import ChatComposer from "@/src/components/shared/chat-composer";

const promptSuggestions = [
  "Server Component và Client Component khác nhau thế nào?",
  "Khi nào nên dùng SSR, SSG hoặc CSR trong Next.js?",
  "useState, useEffect và useRef khác nhau thế nào?",
  "Cách gọi API và xử lý loading, error trong Next.js?",
  "Middleware trong Next.js hoạt động như thế nào?",
  "Node.js xử lý bất đồng bộ với async/await ra sao?",
];

interface NewConversationPanelProps {
  initialMessage?: string;
  errorMessage?: string | null;
  onBeforeSend?: (content: string) => void;
  onSendFailed?: (content: string, error: unknown) => void;
}

export default function NewConversationPanel({
  initialMessage,
  errorMessage,
  onBeforeSend,
  onSendFailed,
}: NewConversationPanelProps) {
  return (
    <section
      aria-label="Khu vực trò chuyện mới"
      className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-7 px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground ring-1 ring-border">
          <span
            aria-hidden="true"
            className="size-2.5 rounded-full bg-primary"
          />
        </span>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          AI Assistant
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl sm:leading-tight">
          Chào bạn, hôm nay mình có thể giúp gì?
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
          Hãy bắt đầu bằng một câu hỏi hoặc chia sẻ điều bạn đang quan tâm.
        </p>
      </div>
      <div className="w-full max-w-2xl">
        <ChatComposer
          compact
          errorMessage={errorMessage}
          initialMessage={initialMessage}
          onBeforeSend={onBeforeSend}
          onSendFailed={onSendFailed}
          suggestions={promptSuggestions}
        />
      </div>
    </section>
  );
}
