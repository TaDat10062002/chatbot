import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import type { ChatConversation } from "@/src/features/chat/types";
import MessageList from "@/src/features/messages/components/message-list";

interface ActiveConversationPanelProps {
  conversation: ChatConversation | null;
  notFound?: boolean;
  onRetry: (messageId: string) => void;
  onEdit: (messageId: string, content: string) => Promise<void>;
}

export default function ActiveConversationPanel({
  conversation,
  notFound = false,
  onRetry,
  onEdit,
}: ActiveConversationPanelProps) {
  if (notFound) {
    return (
      <section
        aria-labelledby="conversation-not-found-title"
        className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-12 text-center sm:px-6 lg:px-8"
      >
        <span className="flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
          <FileQuestion aria-hidden="true" className="size-6" />
        </span>
        <h1 id="conversation-not-found-title" className="mt-5 text-2xl font-semibold tracking-tight">
          Page not found
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
          Cuộc trò chuyện này không tồn tại hoặc đường dẫn không hợp lệ.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Bắt đầu cuộc trò chuyện mới</Link>
        </Button>
      </section>
    );
  }

  if (!conversation) return null;

  return (
    <section
      aria-label="Khu vực trò chuyện"
      className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8"
    >
      <MessageList messages={conversation.messages} onRetry={onRetry} onEdit={onEdit} />
    </section>
  );
}
