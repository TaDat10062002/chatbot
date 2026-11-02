import type { ApiPagination } from "@/src/lib/backend-api";

export type Role = "user" | "assistant";

export type MessageStatus =
  | "pending"
  | "completed"
  | "incomplete"
  | "failed"
  | "idle"
  | "submitted"
  | "streaming";

export interface Message {
  id: string;
  conversationId: string;
  role: Role;
  content: string;
  createdAt: string;
  status?: MessageStatus;
  error?: {
    code?: string;
    message?: string;
  };
  responseId?: string;
}

export interface MessageRecord {
  id: string;
  conversation_id: string;
  role: Role;
  content: string;
  status: "processing" | "completed" | "failed" | null;
  reply_to_message_id: string | null;
  retry_time: number | null;
  created_at: string;
  updated_at: string;
}

export interface MessagePage {
  data: MessageRecord[];
  pagination: ApiPagination;
}
