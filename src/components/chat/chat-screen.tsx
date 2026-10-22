"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { UIEvent } from "react";
import { useChat } from "@/src/features/chat/hook/use-chat";
import ActiveConversationPanel from "./active-conversation-panel";
import ChatComposer from "./chat-composer";
import ChatHeader from "./chat-header";
import NewConversationPanel from "./new-conversation-panel";
import ScrollBottomButton from "./scroll-bottom-button";

interface ChatScreenProps {
  conversationId?: string;
}

export default function ChatScreen({ conversationId }: ChatScreenProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const hasUserScrolledUpRef = useRef(false);
  const shouldScrollAfterSendRef = useRef(false);
  const [showScrollToBottom, setShowScrollToBottom] = useState(false);
  const { conversations, activeConversationId, handleRetry, handleSelect } =
    useChat();

  useEffect(() => {
    if (conversationId) {
      handleSelect({ id: conversationId });
    }
  }, [conversationId, handleSelect]);

  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeConversationId,
  );
  const firstUserMessage = activeConversation?.messages.find(
    (message) => message.role === "user",
  );
  const conversationTitle =
    firstUserMessage?.content.trim() || activeConversation?.title;
  const currentConversationId = activeConversation?.id;
  const activeMessages = activeConversation?.messages;

  const scrollToBottom = useCallback(
    (behavior: ScrollBehavior = "smooth"): void => {
      const scrollContainer = scrollContainerRef.current;
      if (!scrollContainer) return;

      hasUserScrolledUpRef.current = false;
      setShowScrollToBottom(false);
      scrollContainer.scrollTo({
        behavior,
        top: scrollContainer.scrollHeight,
      });
    },
    [],
  );

  const updateUserScrollPosition = (event: UIEvent<HTMLDivElement>): void => {
    const scrollContainer = event.currentTarget;
    const distanceFromBottom =
      scrollContainer.scrollHeight -
      scrollContainer.scrollTop -
      scrollContainer.clientHeight;
    const isAwayFromBottom = distanceFromBottom > 40;

    hasUserScrolledUpRef.current = isAwayFromBottom;
    setShowScrollToBottom(isAwayFromBottom);
  };

  useEffect(() => {
    if (!currentConversationId) {
      hasUserScrolledUpRef.current = false;
      return;
    }

    // thay đổi hội thoại scroll instant ngay dưới cùng của hội thoại đó
    scrollToBottom("instant");
  }, [currentConversationId, scrollToBottom]);

  useEffect(() => {
    if (
      !activeMessages ||
      hasUserScrolledUpRef.current ||
      !shouldScrollAfterSendRef.current
    ) {
      return;
    }

    scrollToBottom();
    shouldScrollAfterSendRef.current = false;
  }, [activeMessages, scrollToBottom]);

  return (
    <main className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-background/35">
      <ChatHeader title={conversationTitle} />

      {activeConversation ? (
        <>
          <div className="relative min-h-0 flex-1">
            <div
              ref={scrollContainerRef}
              aria-label="Hội thoại"
              className="h-full overscroll-contain overflow-y-auto scroll-smooth"
              onScroll={updateUserScrollPosition}
            >
              <ActiveConversationPanel
                conversation={activeConversation}
                onRetry={handleRetry}
              />
            </div>

            {showScrollToBottom && (
              <ScrollBottomButton onPress={() => scrollToBottom()} />
            )}
          </div>

          <div className="mx-auto w-full max-w-3xl shrink-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-6 sm:pb-6 sm:pt-4 lg:px-8">
            <ChatComposer
              onBeforeSend={() => {
                shouldScrollAfterSendRef.current = true;
              }}
            />
          </div>
        </>
      ) : (
        <NewConversationPanel />
      )}
    </main>
  );
}
