"use client";

import { ScrollShadow } from "@heroui/react";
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

    scrollToBottom("auto");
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
    <main className="relative flex min-w-0 flex-1 flex-col">
      <ChatHeader title={activeConversation?.title} />

      {activeConversation ? (
        <>
          <div className="relative min-h-0 flex-1">
            <ScrollShadow
              ref={scrollContainerRef}
              aria-label="Hội thoại"
              className="h-full"
              hideScrollBar
              onScroll={updateUserScrollPosition}
            >
              <ActiveConversationPanel
                conversation={activeConversation}
                onRetry={handleRetry}
              />
            </ScrollShadow>

            {showScrollToBottom && (
              <ScrollBottomButton onPress={() => scrollToBottom()} />
            )}
          </div>

          <div className="mx-auto w-full max-w-[960px] shrink-0 px-6 pb-6 pt-4">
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
