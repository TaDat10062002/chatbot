import type { Conversation } from "../types";
import type { ConversationRecord } from "../types";

export function mapConversation(record: ConversationRecord): Conversation {
  return {
    id: record.id,
    title: record.title,
    createdAt: record.created_at,
    updatedAt: record.updated_at,
  };
}

