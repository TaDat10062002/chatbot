export interface ApiPagination {
  limit: number;
  nextCursor: string | null;
  hasMore: boolean;
}

export interface ConversationRecord {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface MessageRecord {
  id: string;
  conversation_id: string;
  role: "user" | "assistant";
  content: string;
  status: "processing" | "completed" | "failed" | null;
  reply_to_message_id: string | null;
  retry_time: number | null;
  created_at: string;
  updated_at: string;
}

export interface ConversationPage {
  data: ConversationRecord[];
  pagination: ApiPagination;
}

export interface MessagePage {
  data: MessageRecord[];
  pagination: ApiPagination;
}
