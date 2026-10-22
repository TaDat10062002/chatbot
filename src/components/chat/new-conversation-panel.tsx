import ChatComposer from "./chat-composer";

const promptSuggestions = [
  "Server Component và Client Component khác nhau thế nào?",
  "Khi nào nên dùng SSR, SSG hoặc CSR trong Next.js?",
  "Nên quản lý state và fetch data trong React thế nào?",
];

export default function NewConversationPanel() {
  return (
    <section
      aria-label="Khu vực trò chuyện mới"
      className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-7 px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-primary shadow-[0_0_0_6px_color-mix(in_oklch,var(--primary)_12%,transparent)]" />
        </span>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-primary/80">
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
        <ChatComposer compact suggestions={promptSuggestions} />
      </div>
    </section>
  );
}
