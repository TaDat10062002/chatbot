"use client";

import { Button, ScrollShadow } from "@heroui/react";
import { ArrowDown } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import type { Message } from "@/src/features/chat/type";
import ChatLoading from "./chat-loading";
import MessageItem from "./message-item";

interface MessageListProps {
  conversationId: string;
  messages: Message[];
  onRetry: (messageId: string) => void;
  shouldScrollAfterSendRef: React.RefObject<boolean>;
}

export default function MessageList({
  conversationId,
  messages,
  onRetry,
  shouldScrollAfterSendRef,
}: MessageListProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const hasUserScrolledUpRef = useRef(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [showScrollToBottom, setShowScrollToBottom] = useState(false);

  //
  const updateUserScrollPosition = (): void => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const distanceFromBottom =
      scrollContainer.scrollHeight -
      scrollContainer.scrollTop -
      scrollContainer.clientHeight;
    const isAwayFromBottom = distanceFromBottom > 80;

    hasUserScrolledUpRef.current = isAwayFromBottom;
    setShowScrollToBottom(isAwayFromBottom);
  };

  const scrollToBottom = (): void => {
    hasUserScrolledUpRef.current = false;
    setShowScrollToBottom(false);
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // tự cuộn tới cuối khi thay đổi hội thoại chat
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "auto" });
  }, [conversationId]);

  useEffect(() => {
    if (!scrollRef.current || hasUserScrolledUpRef.current) return;

    // kiểm tra nhấn send mới cuộn xuống bên dưới
    if (!shouldScrollAfterSendRef.current) return;
    scrollRef.current.scrollIntoView({ behavior: "smooth" });
    shouldScrollAfterSendRef.current = false;
  }, [messages, shouldScrollAfterSendRef]);

  return (
    <div className="relative min-h-0 flex-1">
      <ScrollShadow
        ref={scrollContainerRef}
        aria-label="Hội thoại"
        className="h-full"
        hideScrollBar
        onScroll={updateUserScrollPosition}
      >
        <div className="flex flex-col gap-4 px-2 py-6">
          {messages.map((message) => (
            <Fragment key={message.id}>
              <MessageItem message={message} onRetry={onRetry} />
              {message.status === "pending" && <ChatLoading />}
            </Fragment>
          ))}
          <div ref={scrollRef} />
        </div>
      </ScrollShadow>

      {showScrollToBottom && (
        <Button
          aria-label="Cuộn xuống tin nhắn mới nhất"
          className="absolute left-1/2 -translate-x-1/2 bottom-4 z-10 rounded-full shadow-lg"
          isIconOnly
          onPress={scrollToBottom}
          variant="primary"
        >
          <ArrowDown />
        </Button>
      )}
    </div>
  );
}
