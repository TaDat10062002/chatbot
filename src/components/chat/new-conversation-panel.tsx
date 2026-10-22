import ChatComposer from "./chat-composer";

export default function NewConversationPanel() {
  return (
    <section
      aria-label="Khu vực trò chuyện mới"
      className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-6 px-4 py-8 sm:px-6"
    >
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary/80">
          AI Assistant
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Chào bạn, hôm nay mình có thể giúp gì?
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
          Hãy bắt đầu bằng một câu hỏi hoặc chia sẻ điều bạn đang quan tâm.
        </p>
      </div>
      <div className="w-full max-w-xl">
        <ChatComposer compact />
      </div>
    </section>
  );
}
