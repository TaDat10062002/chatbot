"use client";

import { useChat } from "@/src/features/chat/hook/use-chat";
import { Button, Input, TextArea } from "@heroui/react";
import { ArrowUp } from "lucide-react";
import { useState, type FormEvent } from "react";

export default function ChatComposer() {
  const [message, setMessage] = useState("");
  const { activeConversationId, handleSend } = useChat();

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    try {
      if (!message.trim()) return;
      handleSend(message);
    } finally {
      setMessage("");
    }

    setMessage("");
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-2xl">
      {activeConversationId ? (
        <div className="overflow-hidden rounded-3xl border border-default-200 bg-surface shadow-surface">
          <TextArea
            aria-label="Nội dung tin nhắn"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Work with AI"
            fullWidth
            variant="secondary"
            className="resize-none field-sizing-content max-h-40 rounded-none border-0 bg-transparent p-5 shadow-none ring-0 placeholder:text-muted"
          />
          <div className="flex items-center justify-end gap-2 px-3 pb-3">
            <Button
              type="submit"
              isIconOnly
              aria-label="Gửi tin nhắn"
              isDisabled={!message.trim()}
              variant="primary"
              className="size-8 rounded-full"
            >
              <ArrowUp />
            </Button>
          </div>
        </div>
      ) : (
        <div className="relative">
          <Input
            aria-label="Nội dung tin nhắn"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Ask AI"
            fullWidth
            className="h-12 rounded-3xl border border-default-200 bg-surface pl-5 pr-20 shadow-surface ring-0 placeholder:text-muted"
          />
          <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-2">
            <Button
              type="submit"
              isIconOnly
              aria-label="Gửi tin nhắn"
              isDisabled={!message.trim()}
              variant="primary"
              className="size-8 rounded-full"
            >
              <ArrowUp />
            </Button>
          </div>
        </div>
      )}
    </form>
  );
}
