import ChatComposer from "./chat-composer";
import ChatEmptyState from "./chat-empty-state";

export default function NewConversationPanel() {
  return (
    <section
      aria-label="Khu vực trò chuyện mới"
      className="mx-auto flex w-full max-w-[960px] flex-1 flex-col items-center justify-center gap-6 px-6"
    >
      <ChatEmptyState />
      <div className="w-full max-w-[960px]">
        <ChatComposer />
      </div>
    </section>
  );
}
