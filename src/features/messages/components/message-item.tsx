"use client";

import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
import {
  CircleAlert,
  Info,
  LoaderCircle,
  Pencil,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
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
  const [originalContent, setOriginalContent] = useState(message.content);
  const [submittedContent, setSubmittedContent] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showTouchEdit, setShowTouchEdit] = useState(false);
  const messageRef = useRef<HTMLDivElement | null>(null);
  const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastPointerWasTouchRef = useRef(false);
  const nextContent = content.trim();
  const hasEditChanges =
    nextContent.length > 0 && nextContent !== originalContent.trim();
  const isUser = message.role === "user";
  const isFailed = !isUser && message.status === "failed";
  const isLoading =
    !isFailed &&
    !isUser &&
    message.status === "streaming" &&
    message.content === "";

  useEffect(() => {
    if (!showTouchEdit) return;
    const hideWhenPressingOutside = (event: PointerEvent) => {
      if (!messageRef.current?.contains(event.target as Node)) {
        setShowTouchEdit(false);
      }
    };
    document.addEventListener("pointerdown", hideWhenPressingOutside);
    return () => document.removeEventListener("pointerdown", hideWhenPressingOutside);
  }, [showTouchEdit]);

  useEffect(() => () => {
    if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
  }, []);

  function cancelLongPress() {
    if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
    longPressTimerRef.current = null;
    touchStartRef.current = null;
  }

  function startLongPress(event: ReactPointerEvent<HTMLDivElement>) {
    lastPointerWasTouchRef.current = event.pointerType === "touch" || event.pointerType === "pen";
    if (!lastPointerWasTouchRef.current || !editable || editing || busy) return;
    cancelLongPress();
    touchStartRef.current = { x: event.clientX, y: event.clientY };
    longPressTimerRef.current = setTimeout(() => {
      setShowTouchEdit(true);
      longPressTimerRef.current = null;
      touchStartRef.current = null;
    }, 450);
  }

  function cancelOnMove(event: ReactPointerEvent<HTMLDivElement>) {
    const start = touchStartRef.current;
    if (start && (Math.abs(event.clientX - start.x) > 10 || Math.abs(event.clientY - start.y) > 10)) {
      cancelLongPress();
    }
  }

  function openEdit() {
    setShowTouchEdit(false);
    setContent(message.content);
    setOriginalContent(message.content);
    setError(null);
    setEditing(true);
  }

  function closeEdit() {
    if (busy) return;
    setEditing(false);
    setError(null);
  }

  async function saveEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hasEditChanges || busy) return;
    setBusy(true);
    setError(null);
    setSubmittedContent(nextContent);
    setEditing(false);
    try {
      await onEdit(message.id, nextContent);
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "Không thể sửa tin nhắn.",
      );
    } finally {
      setSubmittedContent(null);
      setBusy(false);
    }
  }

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
          className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15"
        >
          <Sparkles className="size-4" />
        </span>
      )}

      <div
        ref={messageRef}
        className={cn(
          "group/message relative flex min-w-0 max-w-[90%] flex-col items-start gap-1.5 sm:max-w-[76%]",
          editing && "w-full",
        )}
      >
        {editing ? (
          <form
            className="w-full space-y-2"
            onSubmit={saveEdit}
            aria-busy={busy}
          >
            <div className="rounded-2xl border border-primary/80 bg-background ring-2 ring-primary/25 shadow-[0_0_18px_-4px_var(--primary)] focus-within:ring-primary/45">
              <Textarea
                aria-label="Sửa tin nhắn"
                autoFocus
                className="message-edit-scrollbar-hidden max-h-[50vh] min-h-12 resize-none overflow-x-auto overflow-y-auto whitespace-pre border-0 bg-transparent px-4 py-3 text-[15px] leading-7 shadow-none focus-visible:border-transparent focus-visible:ring-0"
                disabled={busy}
                maxLength={2000}
                onChange={(event) => setContent(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") closeEdit();
                }}
                rows={1}
                value={content}
                wrap="off"
              />
            </div>
            {error && (
              <p className="text-xs text-destructive" role="alert">
                {error}
              </p>
            )}
            <div className="flex items-center justify-end gap-2">
              <span
                className="text-muted-foreground"
                title="Sửa tin nhắn sẽ tạo lại phản hồi và xóa các tin nhắn phía sau."
              >
                <Info aria-hidden="true" className="size-4" />
                <span className="sr-only">
                  Sửa tin nhắn sẽ tạo lại phản hồi và xóa các tin nhắn phía sau.
                </span>
              </span>
              <Button
                disabled={busy}
                onClick={closeEdit}
                size="sm"
                type="button"
                variant="ghost"
              >
                Hủy
              </Button>
              <Button
                aria-busy={busy}
                disabled={busy || !hasEditChanges}
                size="sm"
                type="submit"
                variant="secondary"
              >
                {busy && (
                  <LoaderCircle aria-hidden="true" className="animate-spin" />
                )}
                {busy ? "Đang lưu..." : "Lưu thay đổi"}
              </Button>
            </div>
          </form>
        ) : (
          <Card
            onPointerDown={isUser ? startLongPress : undefined}
            onPointerMove={isUser ? cancelOnMove : undefined}
            onPointerUp={isUser ? cancelLongPress : undefined}
            onPointerCancel={isUser ? cancelLongPress : undefined}
            onPointerLeave={isUser ? cancelLongPress : undefined}
            onContextMenu={isUser ? (event) => { if (lastPointerWasTouchRef.current) event.preventDefault(); } : undefined}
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
          </Card>
        )}

        {editable && !editing && !busy && (
          <Button
            aria-label="Sửa tin nhắn"
            data-revealed={showTouchEdit}
            className="pointer-events-none absolute -bottom-6 right-0 size-6 opacity-0 transition-opacity group-hover/message:pointer-events-auto group-hover/message:opacity-100 group-focus-within/message:pointer-events-auto group-focus-within/message:opacity-100 focus-visible:opacity-100 data-[revealed=true]:pointer-events-auto data-[revealed=true]:opacity-100"
            onClick={openEdit}
            size="icon-xs"
            variant="ghost"
          >
            <Pencil />
          </Button>
        )}
        {error && !editing && (
          <p className="text-xs text-destructive" role="alert">
            {error}
          </p>
        )}
        {isFailed && (
          <Button
            aria-label="Thử lại"
            className="ml-auto text-muted-foreground"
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
