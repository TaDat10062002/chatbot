import type { Conversation, Message } from "@/src/features/chat/type";
import type { ConversationRecord, MessageRecord } from "../types";

export function mapConversation(
  record: ConversationRecord,
  messages: Message[] = [],
): Conversation {
  return {
    id: record.id,
    title: record.title,
    createdAt: record.created_at,
    updatedAt: record.updated_at,
    messages,
  };
}

export function mapMessage(record: MessageRecord): Message {
  return {
    id: record.id,
    conversationId: record.conversation_id,
    role: record.role,
    content: record.content,
    createdAt: record.created_at,
    status: record.status === "processing" ? "streaming" : record.status ?? undefined,
  };
}

