import { Fragment } from "react";
import type { Message } from "@/src/features/chat/type";
import MessageItem from "./message-item";

interface MessageListProps {
  messages: Message[];
  onRetry: (messageId: string) => void;
}

export default function MessageList({ messages, onRetry }: MessageListProps) {
  return (
    <div className="flex flex-col gap-6 py-8 sm:gap-7 sm:py-10">
      {messages.map((message) => (
        <Fragment key={message.id}>
          <MessageItem message={message} onRetry={onRetry} />
        </Fragment>
      ))}
    </div>
  );
}
