"use client";

import { useChat } from "@/src/features/chat/hook/use-chat";
import { Status } from "@/src/features/chat/type";
import { Button, TextArea } from "@heroui/react";
import { ArrowUp } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";

interface ChatComposerProps {
  status: Status;
}

export default function ChatComposer({ status }: ChatComposerProps) {
  const [message, setMessage] = useState("");
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const { handleSend } = useChat();
  const isDisabled = !message.trim() || status === "loading";

  // để cho composer lúc nào cũng autofocus
  useEffect(() => {
    if (status !== "loading") {
      messageInputRef.current?.focus();
    }
  }, [status]);

  async function sendMessage() {
    if (isDisabled) return;
    try {
      handleSend(message.trim());
    } catch (reason) {
      const message =
        reason instanceof Error ? reason.message : "Unexpected exception";

      return new Response(message, { status: 500 });
    } finally {
      setMessage("");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    sendMessage();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>): void {
    if (
      event.key !== "Enter" ||
      event.shiftKey ||
      event.nativeEvent.isComposing
    ) {
      return;
    }

    event.preventDefault();
    sendMessage();
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="overflow-hidden rounded-3xl border border-default-200 bg-surface shadow-surface">
        <TextArea
          aria-label="Nội dung tin nhắn"
          className="field-sizing-content max-h-40 resize-none rounded-none border-0 bg-transparent p-5 shadow-none ring-0 placeholder:text-muted"
          fullWidth
          autoFocus
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Work with AI"
          ref={messageInputRef}
          value={message}
          variant="secondary"
        />
        <div className="flex items-center justify-end px-3 pb-3">
          <Button
            aria-label="Gửi tin nhắn"
            className="size-8 rounded-full"
            isDisabled={isDisabled}
            isIconOnly
            type="submit"
            variant="primary"
          >
            <ArrowUp />
          </Button>
        </div>
      </div>
    </form>
  );
}
