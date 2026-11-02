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

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: string;
  updatedAt: string;
}
