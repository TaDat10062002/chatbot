export type Role = "user" | "assistant";
export interface Message {
  id: string;
  conversationId: string;
  role: Role;
  content: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  pendingReqId?: string | null;
  title: string;
  messages: Message[];
  status: "idle" | "loading" | "error";
  error: string | null;
  createdAt: string;
  updatedAt: string;
}
