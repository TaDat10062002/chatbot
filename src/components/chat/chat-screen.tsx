"use client";

import { ScrollShadow, Spinner, Surface } from "@heroui/react";
import ChatComposer from "./chat-composer";
import ChatHeader from "./chat-header";
import { useChat } from "@/src/features/chat/hook/use-chat";

export default function ChatScreen() {
  const { conversations, activeConversationId } = useChat();
  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeConversationId,
  );

  return (
    <main className="relative flex min-w-0 flex-1 flex-col">
      <ChatHeader title={activeConversation?.title} />

      {activeConversation ? (
        <section
          className="flex min-h-0 flex-1 flex-col px-6 pb-6"
          aria-label="Khu vực trò chuyện"
        >
          <ScrollShadow
            className="min-h-0 flex-1"
            hideScrollBar
            aria-label="Hội thoại"
          >
            <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 py-6">
              {activeConversation.messages.map((message) => {
                const isUser = message.role === "user";

                return (
                  <div
                    key={message.id}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <Surface
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[70%] ${
                        isUser
                          ? "bg-accent text-accent-foreground"
                          : "bg-surface-secondary text-foreground"
                      }`}
                      variant={isUser ? "default" : "secondary"}
                    >
                      {message.content}
                    </Surface>
                  </div>
                );
              })}
              {activeConversation.status === "loading" && (
                <div className="flex justify-start" aria-live="polite">
                  <Surface
                    className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm text-default-500"
                    variant="secondary"
                  >
                    <Spinner
                      aria-label="AI Ä‘ang tráº£ lá»i"
                      color="current"
                      size="sm"
                    />
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span className="size-2.5 animate-bounce rounded-full bg-current motion-reduce:animate-none" />
                      <span className="size-2.5 animate-bounce rounded-full bg-current [animation-delay:-150ms] motion-reduce:animate-none" />
                      <span className="size-2.5 animate-bounce rounded-full bg-current [animation-delay:-300ms] motion-reduce:animate-none" />
                    </div>
                  </Surface>
                </div>
              )}
            </div>
          </ScrollShadow>

          <div className="shrink-0 pt-4">
            <ChatComposer />
          </div>
        </section>
      ) : (
        <section
          className="flex flex-1 items-center justify-center p-6"
          aria-label="Khu vực trò chuyện mới"
        >
          <div className="flex w-full max-w-2xl flex-col items-center text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              Tôi có thể giúp gì cho bạn?
            </h1>
            <p className="mt-2 text-sm text-default-500">
              Bắt đầu một cuộc trò chuyện mới từ đây.
            </p>
            <div className="mt-6 w-full">
              <ChatComposer />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
