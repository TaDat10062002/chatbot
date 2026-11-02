import type { Message, MessageRecord } from "../types";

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
