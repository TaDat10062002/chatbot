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
  suggestions?: string[];
}

export default function ChatComposer({
  compact = false,
  onBeforeSend,
  suggestions = [],
}: ChatComposerProps) {
  const [message, setMessage] = useState("");
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const { handleSend } = useChat();
  const isDisabled = !message.trim();
  const showToolbar = !compact || message.includes("\n");

  function selectSuggestion(suggestion: string): void {
    setMessage(suggestion);
    messageInputRef.current?.focus();
  }

  const renderSendButton = (positionClassName: string) => (
    <Button
      aria-label="Gửi tin nhắn"
      className={cn(
        "size-9 rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/20 transition-colors hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none motion-reduce:transition-none",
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
      {compact && suggestions.length > 0 && (
        <div className="mb-3 grid gap-2 sm:grid-cols-3">
          {suggestions.map((suggestion) => (
            <Button
              className="h-auto min-h-12 justify-start whitespace-normal rounded-2xl border-border/70 bg-card/70 px-3 py-2.5 text-left text-xs leading-5 text-muted-foreground shadow-none hover:border-primary/30 hover:bg-primary/5 hover:text-foreground"
              key={suggestion}
              onClick={() => selectSuggestion(suggestion)}
              type="button"
              variant="outline"
            >
              {suggestion}
            </Button>
          ))}
        </div>
      )}
      <div
        className={cn(
          "relative overflow-hidden border border-border/80 bg-card/95 shadow-[0_18px_42px_-28px_color-mix(in_oklch,var(--foreground)_30%,transparent)] ring-1 ring-foreground/5 backdrop-blur-xl transition-all focus-within:border-primary/45 focus-within:ring-4 focus-within:ring-primary/10",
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
          <div className="relative flex h-12 shrink-0 items-center border-t border-border/60 bg-muted/20 px-3">
            {!compact && (
              <p className="text-[11px] text-muted-foreground">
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
