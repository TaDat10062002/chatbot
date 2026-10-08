"use client";

import { ScrollShadow, Spinner, Surface } from "@heroui/react";
import ChatComposer from "./chat-composer";
import ChatHeader from "./chat-header";
import { useChat } from "@/src/features/chat/hook/use-chat";
import { ChatError } from "./chat-error";
import ChatEmptyState from "./chat-empty-state";
import { useEffect, useRef } from "react";

export default function ChatScreen() {
  const { conversations, activeConversationId } = useChat();
  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeConversationId,
  );

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const scrollShadowRef = useRef<HTMLDivElement | null>(null);
  const previousScroll = useRef(0);
  const isScrollingUp = useRef<boolean>(false);

  const handleScroll = () => {
    const element = scrollShadowRef.current;
    if (!element) return;

    // lấy vị trí hiện tại
    const currentScrollTop = element.scrollTop;

    // nếu vị trí scroll hiện tại bé hơn scroll trước là đã xem tin cũ
    isScrollingUp.current = currentScrollTop < previousScroll.current;

    previousScroll.current = currentScrollTop;
  };

  useEffect(() => {
    if (!scrollRef.current || isScrollingUp.current) return;

    // tự động cuộn chính xác đến điểm neo
    scrollRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [activeConversation?.status]);

  return (
    <main className="relative flex min-w-0 flex-1 flex-col">
      <ChatHeader title={activeConversation?.title} />

      {activeConversation ? (
        <section
          className="flex min-h-0 w-full max-w-4xl mx-auto flex-1 flex-col px-6 pb-6"
          aria-label="Khu vực trò chuyện"
        >
          <ScrollShadow
            ref={scrollShadowRef}
            onScroll={handleScroll}
            className="min-h-0 flex-1"
            hideScrollBar
            aria-label="Hội thoại"
          >
            <div className="flex px-2 flex-col gap-4 py-6">
              {activeConversation.messages?.map((message) => {
                const isUser = message.role === "user";

                return (
                  <div
                    key={message.id}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <Surface
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[70%] text-wrap ${
                        isUser
                          ? "bg-accent text-accent-foreground"
                          : "bg-surface-secondary text-foreground"
                      }`}
                      variant={isUser ? "default" : "default"}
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

              {activeConversation.status === "error" &&
                activeConversation.error && <ChatError />}
            </div>
            {/* Điểm neo   */}
            <div ref={scrollRef} />
          </ScrollShadow>
          <div className="shrink-0 pt-4">
            <ChatComposer status={activeConversation?.status} />
          </div>
        </section>
      ) : (
        <section
          className="flex w-full mx-auto max-w-4xl flex-1 flex-col items-center justify-center gap-6 px-6"
          aria-label="Khu vực trò chuyện mới"
        >
          <ChatEmptyState />
          <div className="w-full">
            <ChatComposer status="idle" />
          </div>
        </section>
      )}
    </main>
  );
}
