import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Astroid, CircleAlert, RotateCcw, Pencil, Check, X } from "lucide-react";
import { useState } from "react";
import { Textarea } from "@/src/components/ui/textarea";
import { cn } from "@/src/lib/utils";
import type { Message } from "@/src/features/messages/types";
import ChatLoading from "./chat-loading";

interface MessageItemProps {
  message: Message;
  onRetry: (messageId: string) => void;
  onEdit: (messageId: string, content: string) => Promise<void>;
  editable?: boolean;
}

export default function MessageItem({
  message,
  onRetry,
  onEdit,
  editable = false,
}: MessageItemProps) {
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(message.content);
  const [submittedContent, setSubmittedContent] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const nextContent = content.trim();
  const hasEditChanges = nextContent.length > 0 && nextContent !== message.content.trim();
  const isUser = message.role === "user";
  const isFailed = !isUser && message.status === "failed";
  const isLoading =
    !isFailed &&
    !isUser &&
    message.status === "streaming" &&
    message.content === "";

  const assistantContent = isFailed ? (
    <div
      aria-live="assertive"
      className="flex items-center gap-2 text-sm leading-6 text-destructive"
      role="status"
    >
      <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
      <span>Không thể tạo phản hồi.</span>
    </div>
  ) : isLoading ? (
    <ChatLoading showIcon={false} />
  ) : (
    message.content
  );

  return (
    <div className={cn("flex gap-3", isUser ? "justify-end" : "items-start")}>
      {!isUser && (
        <span
          aria-hidden="true"
          className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground ring-1 ring-border"
        >
          <Astroid className="size-4" />
        </span>
      )}

      <div className="flex min-w-0 max-w-[90%] flex-col items-start gap-1.5 sm:max-w-[76%]">
        {editing ? (
          <div className="w-full min-w-64 space-y-2">
            <Textarea
              aria-label="Sửa tin nhắn"
              autoFocus
              disabled={busy}
              maxLength={2000}
              onChange={(event) => setContent(event.target.value)}
              value={content}
            />
            <div className="flex justify-end gap-1">
              <Button aria-label="Hủy sửa tin nhắn" disabled={busy} onClick={() => { setEditing(false); setContent(message.content); setError(null); }} size="icon-sm" variant="ghost"><X /></Button>
              <Button aria-label="Lưu tin nhắn" disabled={busy || !hasEditChanges} onClick={async () => {
                if (!hasEditChanges) return;
                setBusy(true);
                setError(null);
                setSubmittedContent(nextContent);
                setEditing(false);
                try { await onEdit(message.id, nextContent); }
                catch (reason) { setError(reason instanceof Error ? reason.message : "Không thể sửa tin nhắn."); }
                finally { setSubmittedContent(null); setBusy(false); }
              }} size="icon-sm" variant="ghost"><Check /></Button>
            </div>
          </div>
        ) : <Card
          className={cn(
            "w-fit max-w-full break-words rounded-xl border px-4 py-3 text-[15px] leading-7 [overflow-wrap:anywhere]",
            isUser
              ? "rounded-br-md border-primary/10 bg-primary text-primary-foreground shadow-none select-text"
              : isFailed
                ? "rounded-tl-md border-destructive/25 bg-destructive/5 py-2 text-destructive ring-0"
                : "rounded-tl-md border-border bg-card py-1 text-foreground ring-0",
          )}
        >
          {isUser ? submittedContent ?? message.content : assistantContent}
        </Card>}

        {editable && !editing && !busy && (
          <Button aria-label="Sửa tin nhắn" className="ml-auto text-muted-foreground" onClick={() => { setContent(message.content); setEditing(true); }} size="icon-xs" variant="ghost"><Pencil /></Button>
        )}
        {error && <p className="text-xs text-destructive" role="alert">{error}</p>}
        {isFailed && (
          <Button
            aria-label="Thử lại"
            className="text-muted-foreground ml-auto"
            onClick={() => onRetry(message.id)}
            size="icon-xs"
            title="Thử lại"
            variant="ghost"
          >
            <RotateCcw aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  );
}
