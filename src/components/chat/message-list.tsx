"use client";

import { ScrollShadow } from "@heroui/react";
import type { Message, Status } from "@/src/features/chat/type";
import ChatError from "./chat-error";
import ChatLoading from "./chat-loading";
import MessageItem from "./message-item";
import { useEffect, useRef } from "react";

interface MessageListProps {
  conversationId: string;
  messages: Message[];
  status: Status;
  error: string | null;
  onRetry: () => void;
}

export default function MessageList({
  messages,
  status,
  error,
  onRetry,
}: MessageListProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const hasUserScrolledUpRef = useRef(false);

  const updateUserScrollPosition = () => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const distanceFromBottom =
      scrollContainer.scrollHeight -
      scrollContainer.scrollTop -
      scrollContainer.clientHeight;

    hasUserScrolledUpRef.current = distanceFromBottom > 10;
  };

  useEffect(() => {
    if (!scrollRef.current || hasUserScrolledUpRef.current) return;
    scrollRef.current.scrollIntoView({
      behavior: "smooth",
    });
  }, [status]);

  return (
    <ScrollShadow
      ref={scrollContainerRef}
      aria-label="Hội thoại"
      className="min-h-0 flex-1"
      onScroll={updateUserScrollPosition}
      hideScrollBar
    >
      <div className="flex flex-col gap-4 px-2 py-6">
        {messages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}
        {status === "loading" && <ChatLoading />}
        {status === "error" && error && (
          <ChatError error={error} onRetry={onRetry} />
        )}
        <div ref={scrollRef} />
      </div>
    </ScrollShadow>
  );
}
