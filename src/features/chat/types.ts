import type { Conversation } from "@/src/features/conversations/types";
import type { Message } from "@/src/features/messages/types";

export interface ChatConversation extends Conversation {
  messages: Message[];
}
