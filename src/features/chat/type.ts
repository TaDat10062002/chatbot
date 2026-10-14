export type Role = "user" | "assistant";
export interface Message {
  id: string;
  conversationId: string;
  role: Role;
  content: string;
  createdAt: string;
}

export type Status = "idle" | "success" | "loading" | "error";

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  status: Status;
  error: string | null;
  createdAt: string;
  updatedAt: string;
}
