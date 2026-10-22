"use client";

import { useChat } from "@/src/features/chat/hook/use-chat";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";

interface ChatComposerProps {
  compact?: boolean;
  onBeforeSend?: () => void;
}

export default function ChatComposer({
  compact = false,
  onBeforeSend,
}: ChatComposerProps) {
  const [message, setMessage] = useState("");
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const { handleSend } = useChat();
  const isDisabled = !message.trim();
  const showToolbar = !compact || message.includes("\n");

  const renderSendButton = (positionClassName: string) => (
    <Button
      aria-label="Gửi tin nhắn"
      className={cn(
        "size-9 rounded-xl bg-gradient-to-br from-slate-600 to-blue-900 text-white shadow-md shadow-blue-900/20 transition-transform hover:scale-105 hover:from-slate-500 hover:to-blue-800 disabled:from-muted disabled:to-muted disabled:text-muted-foreground disabled:shadow-none motion-reduce:transition-none",
        positionClassName,
      )}
      disabled={isDisabled}
      size="icon"
      type="submit"
    >
      <ArrowUp />
    </Button>
  );

  // để cho composer lúc nào cũng autofocus
  useEffect(() => {
    messageInputRef.current?.focus();
  }, []);

  async function sendMessage() {
    if (isDisabled) return;
    try {
      onBeforeSend?.();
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
      <div
        className={cn(
          "overflow-hidden border border-primary/15 bg-card/85 shadow-[0_16px_45px_-28px_oklch(var(--primary)/0.3)] ring-1 ring-primary/5 backdrop-blur-xl transition-all focus-within:border-primary/45 focus-within:ring-4 focus-within:ring-primary/10",
          "relative",
          compact ? "rounded-2xl" : "rounded-[1.5rem]",
        )}
      >
        <div className="relative">
          <Textarea
            aria-label="Nội dung tin nhắn"
            className={cn(
              "field-sizing-content max-h-40 resize-none rounded-none border-0 bg-transparent px-4 shadow-none ring-0 outline-none placeholder:text-muted-foreground focus-visible:border-transparent focus-visible:ring-0",
              compact
                ? "min-h-12 max-h-40 overflow-y-auto py-3 pr-14 text-sm"
                : "min-h-20 p-4 pb-3 text-[15px] leading-6 sm:p-5 sm:pb-3",
            )}
            autoFocus
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Work with AI"
            ref={messageInputRef}
            rows={compact ? 1 : undefined}
            value={message}
          />
        </div>
        {showToolbar && (
          <div className="relative flex h-12 shrink-0 items-center border-t border-primary/10 bg-primary/[0.02] px-3">
            {!compact && (
              <p className="text-[11px] text-muted-foreground/75">
                Enter để gửi · Shift + Enter để xuống dòng
              </p>
            )}
            {renderSendButton("absolute right-3 bottom-1.5")}
          </div>
        )}
        {!showToolbar && (
          renderSendButton("absolute right-3 bottom-1.5")
        )}
      </div>
    </form>
  );
}
