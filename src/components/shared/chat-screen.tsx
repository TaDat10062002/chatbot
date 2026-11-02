"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { UIEvent } from "react";
import { useChat } from "@/src/features/chat/hooks/use-chat";
import ActiveConversationPanel from "@/src/features/chat/components/active-conversation-panel";
import ChatComposer from "./chat-composer";
import ChatHeader from "@/src/features/chat/components/chat-header";
import NewConversationPanel from "@/src/features/chat/components/new-conversation-panel";
import ScrollBottomButton from "@/src/features/chat/components/scroll-bottom-button";
import { Button } from "@/src/components/ui/button";
import { LoaderCircle } from "lucide-react";
import MessageHistorySkeleton from "@/src/features/messages/components/message-history-skeleton";
import type { ChatConversation } from "@/src/features/chat/types";
import { z } from "zod";

interface ChatScreenProps {
  conversationId?: string;
}

export default function ChatScreen({ conversationId }: ChatScreenProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const hasUserScrolledUpRef = useRef(false);
  const shouldScrollAfterSendRef = useRef(false);
  const lastScrolledConversationIdRef = useRef<string | null>(null);
  const previousScrollTopRef = useRef(0);
  const scrollRestoreRef = useRef<{
    conversationId: string;
    scrollHeight: number;
    scrollTop: number;
  } | null>(null);
  const [showScrollToBottom, setShowScrollToBottom] = useState(false);
  const [pendingConversation, setPendingConversation] = useState<ChatConversation | null>(null);
  const [restoredDraft, setRestoredDraft] = useState("");
  const [creationError, setCreationError] = useState<string | null>(null);
  const {
    conversations, activeConversationId, messageStatus, messageError, messageNotFound,
    hasOlderMessages, olderMessageStatus, olderMessageError,
    handleRetry, handleEdit, handleSelect, handleCreate, loadOlderMessages,
  } = useChat();

  useEffect(() => {
    if (conversationId && z.uuid().safeParse(conversationId).success) {
      void handleSelect({ id: conversationId }).catch(() => undefined);
    } else if (!conversationId) {
      handleCreate(false);
    }
  }, [conversationId, handleSelect, handleCreate]);

  const activeConversation = conversations.find(
    (conversation) => conversation.id === (conversationId ?? activeConversationId),
  );
  const isCreatingConversation = !conversationId && !activeConversation && Boolean(pendingConversation);
  const displayedConversation = activeConversation ?? (!conversationId ? pendingConversation : null);
  const isConversationNotFound = Boolean(
    conversationId &&
    (!z.uuid().safeParse(conversationId).success || messageNotFound[conversationId]),
  );
  const conversationTitle = isConversationNotFound ? undefined : displayedConversation?.title;
  const currentConversationId = displayedConversation?.id;
  const activeMessages = displayedConversation?.messages;
  const activeMessageStatus = messageStatus[currentConversationId ?? ""];
  const olderStatus = olderMessageStatus[currentConversationId ?? ""];
  const isStreaming = activeMessages?.some(
    (message) => message.role === "assistant" && message.status === "streaming",
  ) ?? false;

  function beginFirstMessage(content: string) {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    setCreationError(null);
    setRestoredDraft("");
    setPendingConversation({
      id, title: content, createdAt: now, updatedAt: now,
      messages: [
        { id: crypto.randomUUID(), conversationId: id, role: "user", content, createdAt: now, status: "submitted" },
        { id: crypto.randomUUID(), conversationId: id, role: "assistant", content: "", createdAt: now, status: "streaming" },
      ],
    });
  }

  function failFirstMessage(content: string, error: unknown) {
    setPendingConversation(null);
    setRestoredDraft(content);
    setCreationError(error instanceof Error ? error.message : "Không thể tạo cuộc trò chuyện.");
  }

  const loadOlder = useCallback(() => {
    if (!currentConversationId || !hasOlderMessages[currentConversationId] ||
      olderMessageStatus[currentConversationId] === "loading" ||
      scrollRestoreRef.current) return;
    const node = scrollContainerRef.current;
    if (!node) return;
    scrollRestoreRef.current = {
      conversationId: currentConversationId,
      scrollHeight: node.scrollHeight,
      scrollTop: node.scrollTop,
    };
    void loadOlderMessages(currentConversationId).then((applied) => {
      if (!applied && scrollRestoreRef.current?.conversationId === currentConversationId) {
        scrollRestoreRef.current = null;
      }
    }).catch(() => {
      if (scrollRestoreRef.current?.conversationId === currentConversationId) {
        scrollRestoreRef.current = null;
      }
    });
  }, [currentConversationId, hasOlderMessages, olderMessageStatus, loadOlderMessages]);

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
      previousScrollTopRef.current = scrollContainer.scrollTop;
    },
    [],
  );

  const updateUserScrollPosition = (event: UIEvent<HTMLDivElement>): void => {
    const scrollContainer = event.currentTarget;
    const movingUp = scrollContainer.scrollTop < previousScrollTopRef.current - 1;
    const movingDown = scrollContainer.scrollTop > previousScrollTopRef.current + 1;
    previousScrollTopRef.current = scrollContainer.scrollTop;
    const distanceFromBottom =
      scrollContainer.scrollHeight -
      scrollContainer.scrollTop -
      scrollContainer.clientHeight;
    const isAwayFromBottom = distanceFromBottom > 40;

    if (movingUp && isAwayFromBottom) hasUserScrolledUpRef.current = true;
    else if (movingDown && !isAwayFromBottom) hasUserScrolledUpRef.current = false;
    setShowScrollToBottom(isAwayFromBottom);
    if (movingUp && scrollContainer.scrollTop <= 120) loadOlder();
  };

  useLayoutEffect(() => {
    const restore = scrollRestoreRef.current;
    const node = scrollContainerRef.current;
    if (!restore || !node || restore.conversationId !== currentConversationId ||
      olderStatus !== "loaded") return;
    const top = restore.scrollTop + node.scrollHeight - restore.scrollHeight;
    previousScrollTopRef.current = top;
    node.scrollTo({ top, behavior: "instant" });
    scrollRestoreRef.current = null;
  }, [activeMessages, currentConversationId, olderStatus]);

  useEffect(() => {
    if (scrollRestoreRef.current?.conversationId !== currentConversationId) {
      scrollRestoreRef.current = null;
    }
    if (!currentConversationId) {
      hasUserScrolledUpRef.current = false;
      lastScrolledConversationIdRef.current = null;
      scrollRestoreRef.current = null;
      previousScrollTopRef.current = 0;
      return;
    }
    if (lastScrolledConversationIdRef.current !== currentConversationId) {
      previousScrollTopRef.current = 0;
    }
    if (activeMessageStatus === "loaded" && lastScrolledConversationIdRef.current !== currentConversationId) {
      lastScrolledConversationIdRef.current = currentConversationId;
      scrollToBottom("instant");
    }
  }, [currentConversationId, activeMessageStatus, scrollToBottom]);

  useLayoutEffect(() => {
    const shouldFollow = isStreaming || shouldScrollAfterSendRef.current;
    if (!isStreaming) shouldScrollAfterSendRef.current = false;
    if (
      !activeMessages ||
      !shouldFollow ||
      hasUserScrolledUpRef.current ||
      scrollRestoreRef.current?.conversationId === currentConversationId
    ) {
      return;
    }

    scrollToBottom("instant");
  }, [activeMessages, currentConversationId, isStreaming, scrollToBottom]);

  return (
    <main className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-background">
      <ChatHeader title={conversationTitle} />

      {isConversationNotFound ? (
        <ActiveConversationPanel
          conversation={null}
          notFound
          onRetry={handleRetry}
          onEdit={handleEdit}
        />
      ) : displayedConversation ? (
        <>
          <div className="relative min-h-0 flex-1">
            <div
              ref={scrollContainerRef}
              aria-label="Hội thoại"
              className="h-full overscroll-contain overflow-y-auto scroll-smooth"
              onScroll={updateUserScrollPosition}
            >
              {activeMessageStatus !== "loaded" && displayedConversation.messages.length === 0 && !messageError[displayedConversation.id] && (
                <MessageHistorySkeleton />
              )}
              {messageError[displayedConversation.id] && (
                <div className="px-4 py-4 text-sm text-destructive" role="alert">
                  {messageError[displayedConversation.id]}
                  <Button className="ml-2" onClick={() => void handleSelect({ id: displayedConversation.id }).catch(() => undefined)} type="button" variant="link">Thử lại</Button>
                </div>
              )}
              {hasOlderMessages[displayedConversation.id] && (
                <div className="flex justify-center px-4 pt-4" role={olderMessageStatus[displayedConversation.id] === "loading" ? "status" : undefined}>
                  <Button
                    disabled={olderMessageStatus[displayedConversation.id] === "loading"}
                    onClick={loadOlder}
                    type="button"
                    variant="ghost"
                  >
                    {olderMessageStatus[displayedConversation.id] === "loading" && <LoaderCircle aria-hidden="true" className="animate-spin" />}
                    {olderMessageStatus[displayedConversation.id] === "loading" ? "Đang tải tin nhắn cũ..." : "Tải tin nhắn cũ"}
                  </Button>
                </div>
              )}
              {olderMessageError[displayedConversation.id] && (
                <p className="px-4 py-2 text-center text-sm text-destructive" role="alert">
                  {olderMessageError[displayedConversation.id]}
                </p>
              )}
              <ActiveConversationPanel
                conversation={displayedConversation}
                onRetry={handleRetry}
                onEdit={handleEdit}
              />
            </div>

            {showScrollToBottom && (
              <ScrollBottomButton onPress={() => scrollToBottom()} />
            )}
          </div>

          <div className="mx-auto w-full max-w-4xl shrink-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-6 sm:pb-6 sm:pt-4 lg:px-8">
            <ChatComposer
              disabled={isCreatingConversation}
              onBeforeSend={() => {
                hasUserScrolledUpRef.current = false;
                shouldScrollAfterSendRef.current = true;
              }}
            />
          </div>
        </>
      ) : conversationId ? (
        messageError[conversationId] ? (
          <div className="px-6 py-8 text-sm text-destructive" role="alert">
            {messageError[conversationId]}
            <Button className="ml-2" onClick={() => void handleSelect({ id: conversationId }).catch(() => undefined)} type="button" variant="link">Thử lại</Button>
          </div>
        ) : <MessageHistorySkeleton />
      ) : (
        <NewConversationPanel
          errorMessage={creationError}
          initialMessage={restoredDraft}
          onBeforeSend={beginFirstMessage}
          onSendFailed={failFirstMessage}
        />
      )}
    </main>
  );
}
