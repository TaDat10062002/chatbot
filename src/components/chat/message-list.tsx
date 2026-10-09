"use client";

import { ScrollShadow } from "@heroui/react";
import type { Conversation, Message } from "@/src/features/chat/type";
import useAutoScroll from "@/src/features/chat/hook/useAutoScroll";
import ChatError from "./chat-error";
import ChatLoading from "./chat-loading";
import MessageItem from "./message-item";

interface MessageListProps {
  conversationId: string;
  messages: Message[];
  status: Conversation["status"];
  error: string | null;
  onRetry: () => void;
}

export default function MessageList({
  conversationId,
  messages,
  status,
  error,
  onRetry,
}: MessageListProps) {
  const { scrollRef, handleScroll } = useAutoScroll({
    conversationId,
    itemCount: messages.length,
    status,
  });

  return (
    <ScrollShadow
      ref={scrollRef}
      aria-label="Hội thoại"
      className="min-h-0 flex-1"
      hideScrollBar
      onScroll={handleScroll}
    >
      <div className="flex flex-col gap-4 px-2 py-6">
        {messages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}
        {status === "loading" && <ChatLoading />}
        {status === "error" && error && (
          <ChatError error={error} onRetry={onRetry} />
        )}
      </div>
    </ScrollShadow>
  );
}
