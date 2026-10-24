export type Role = "user" | "assistant";

export type MessageStatus =
  | "pending"
  | "completed"
  | "incomplete"
  | "failed"
  | "idle"
  | "submitted"
  | "streaming"
  | "cancelled";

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

export interface ChatApiData {
  status: "success";
  answer: string;
  responseId: string;
}

export interface ChatApiResponse {
  success: true;
  data: ChatApiData;
}

export interface ChatApiErrorResponse {
  success: false;
  error: {
    code?: string;
    error?: string;
    message: string;
  };
}
