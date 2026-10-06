"use client";

import { Button, Input, TextArea } from "@heroui/react";
import { ArrowUp } from "lucide-react";
import { useState, type FormEvent } from "react";

import { cn } from "@/src/libs/utill";

interface ChatComposerProps {
  hasConversation: boolean;
  onMessageSent: () => void;
}

export default function ChatComposer({
  hasConversation,
  onMessageSent,
}: ChatComposerProps) {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!message.trim()) return;

    setMessage("");
    onMessageSent();
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-2xl">
      <div className="relative">
        {hasConversation ? (
          <TextArea
            aria-label="Nội dung tin nhắn"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Work with AI"
            rows={3}
            fullWidth
            variant="secondary"
            className="resize-none rounded-3xl border border-zinc-100 bg-white p-5 pb-14 shadow ring-0 placeholder:text-gray-400"
          />
        ) : (
          <Input
            aria-label="Nội dung tin nhắn"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Ask AI"
            fullWidth
            className="h-12 rounded-3xl border border-zinc-100 bg-white pl-5 pr-20 shadow ring-0 placeholder:text-gray-400"
          />
        )}
        <div
          className={cn(
            "absolute right-2 flex items-center gap-2",
            hasConversation ? "bottom-4" : "top-1/2 -translate-y-1/2",
          )}
        >
          <Button
            type="submit"
            isIconOnly
            aria-label="Gửi tin nhắn"
            isDisabled={!message.trim()}
            className="size-8 rounded-full bg-[#3A83F7]"
          >
            <ArrowUp />
          </Button>
        </div>
      </div>
    </form>
  );
}
