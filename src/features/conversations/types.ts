import type { ApiPagination } from "@/src/lib/backend-api";

export interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export interface ConversationRecord {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface ConversationPage {
  data: ConversationRecord[];
  pagination: ApiPagination;
}
