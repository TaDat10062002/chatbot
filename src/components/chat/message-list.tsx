import { Fragment } from "react";
import type { Message } from "@/src/features/chat/type";
import ChatLoading from "./chat-loading";
import MessageItem from "./message-item";

interface MessageListProps {
  messages: Message[];
  onRetry: (messageId: string) => void;
}

export default function MessageList({
  messages,
  onRetry,
}: MessageListProps) {
  return (
    <div className="flex flex-col gap-4 px-2 py-6">
      {messages.map((message) => (
        <Fragment key={message.id}>
          <MessageItem message={message} onRetry={onRetry} />
          {message.status === "pending" && <ChatLoading />}
        </Fragment>
      ))}
    </div>
  );
}
