"use client";

import { useChat } from "@/src/features/chat/hooks/use-chat";
import { Button } from "@/src/components/ui/button";
import { Textarea } from "@/src/components/ui/textarea";
import { ArrowUp } from "lucide-react";
import { cn } from "@/src/lib/utils";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";

interface ChatComposerProps {
  compact?: boolean;
  disabled?: boolean;
  errorMessage?: string | null;
  initialMessage?: string;
  onBeforeSend?: (content: string) => void;
  onSendFailed?: (content: string, error: unknown) => void;
  suggestions?: string[];
}

export default function ChatComposer({
  compact = false,
  disabled = false,
  errorMessage,
  initialMessage = "",
  onBeforeSend,
  onSendFailed,
  suggestions = [],
}: ChatComposerProps) {
  const [message, setMessage] = useState(initialMessage);
  const [sending, setSending] = useState(false);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const {
    handleSend,
    sendError,
    conversations,
    activeConversationId,
  } = useChat();

  const conversation = conversations.find(
    (conversation) => conversation.id === activeConversationId,
  );

  const assistantMessage = conversation?.messages.findLast(
    (message) => message.role === "assistant",
  );
  const isDisabled =
    disabled || !message.trim() || sending || assistantMessage?.status === "streaming";

  function selectSuggestion(suggestion: string): void {
    setMessage(suggestion);
    messageInputRef.current?.focus();
  }

  const renderSendButton = (className?: string) => (
    <Button
      aria-label="Gửi tin nhắn"
      className={cn(
        "size-11 shrink-0 cursor-pointer rounded-full bg-primary text-primary-foreground shadow-none transition-colors hover:bg-primary/90 active:scale-95 disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none motion-reduce:transition-none motion-reduce:active:scale-100 sm:size-9",
        className,
      )}
      disabled={isDisabled}
      size="icon"
      type="submit"
    >
      <ArrowUp />
    </Button>
  );

  // Avoid opening the mobile keyboard as soon as a conversation loads.
  useEffect(() => {
    if (!disabled && window.matchMedia("(min-width: 640px)").matches) {
      messageInputRef.current?.focus();
    }
  }, [disabled]);

  async function sendMessage() {
    if (disabled || assistantMessage?.status === "streaming" || sending || !message.trim()) return;
    const content = message.trim();
    setSending(true);
    setMessage("");
    try {
      onBeforeSend?.(content);
      await handleSend(content);
    } catch (error) {
      setMessage(content);
      onSendFailed?.(content, error);
    } finally {
      setSending(false);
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
      event.nativeEvent.isComposing ||
      window.matchMedia("(max-width: 639px)").matches
    ) {
      return;
    }

    event.preventDefault();
    sendMessage();
  }

  return (
    <form onSubmit={handleSubmit}>
      {(errorMessage ?? sendError) && <p className="mb-2 text-sm text-destructive" role="alert">{errorMessage ?? sendError}</p>}
      {compact && suggestions.length > 0 && (
        <div aria-label="Gợi ý câu hỏi" className="mb-3 hidden gap-2 sm:grid sm:grid-cols-3" role="group">
          {suggestions.map((suggestion) => (
            <Button
              className="h-auto min-h-12 min-w-0 w-full justify-start whitespace-normal rounded-lg border-border bg-background px-3 py-2.5 text-left text-xs leading-5 text-muted-foreground shadow-none hover:border-primary/40 hover:bg-muted hover:text-foreground"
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
          "relative overflow-hidden border border-border bg-card shadow-[0_12px_28px_-22px_color-mix(in_oklch,var(--foreground)_28%,transparent)] transition-[border-color,box-shadow] focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10",
          compact ? "rounded-2xl sm:rounded-lg" : "rounded-2xl sm:rounded-xl",
        )}
      >
        <div className={cn("flex min-w-0 items-end gap-2 p-2", !compact && "sm:block sm:p-0")}>
          <Textarea
            aria-label="Nội dung tin nhắn"
            disabled={disabled}
            className={cn(
              "field-sizing-content min-h-11 min-w-0 flex-1 max-h-36 resize-none overflow-y-auto rounded-none border-0 bg-transparent px-3 py-2.5 text-base leading-6 shadow-none ring-0 outline-none placeholder:text-muted-foreground focus-visible:border-transparent focus-visible:ring-0 sm:max-h-40 sm:text-sm",
              compact
                ? "sm:min-h-12 sm:px-4 sm:py-3"
                : "sm:min-h-20 sm:p-5 sm:pb-3 sm:text-[15px]",
            )}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Work with AI"
            ref={messageInputRef}
            rows={1}
            value={message}
          />
          {renderSendButton(compact ? undefined : "sm:hidden")}
        </div>
        {!compact && (
          <div className="hidden h-12 shrink-0 items-center justify-between border-t border-border bg-muted/30 px-3 sm:flex">
            <p className="text-[11px] text-muted-foreground">
              Enter để gửi · Shift + Enter để xuống dòng
            </p>
            {renderSendButton()}
          </div>
        )}
      </div>
    </form>
  );
}
