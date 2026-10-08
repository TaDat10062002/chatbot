"use client";

import { useChat } from "@/src/features/chat/hook/use-chat";
import { Button, Input, TextArea } from "@heroui/react";
import { ArrowUp, Square } from "lucide-react";
import { useState, type FormEvent } from "react";

export default function ChatComposer({
  status,
}: {
  status: "idle" | "loading" | "error";
}) {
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
  }

  const isDisabled = !message.trim();

  const handleOnKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter") {
      if (e.shiftKey) {
        return;
      }
      if (!message.trim()) return;
      e.preventDefault();
      handleSend(message);
      setMessage("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="overflow-hidden rounded-3xl border border-default-200 bg-surface shadow-surface">
        <TextArea
          onKeyDown={(e) => handleOnKeyDown(e)}
          aria-label="Nội dung tin nhắn"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Work with AI"
          fullWidth
          variant="secondary"
          className={`resize-none field-sizing-content ${activeConversationId ? "max-h-40" : ""}  rounded-none border-0 bg-transparent p-5 shadow-none ring-0 placeholder:text-muted`}
        />
        <div className="flex items-center justify-end gap-2 px-3 pb-3">
          <Button
            type="submit"
            isIconOnly
            aria-label="Gửi tin nhắn"
            isDisabled={isDisabled}
            variant="primary"
            className="size-8 rounded-full"
          >
            <ArrowUp />
          </Button>
        </div>
      </div>
    </form>
  );
}
