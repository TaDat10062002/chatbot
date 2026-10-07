import { useAppDispatch, useAppSelector } from "@/src/redux/hook";
import {
  create_conversation,
  response_success,
  select_conversation,
  send_message,
} from "@/src/redux/slices/chat/chat.slice";
import { Message } from "../type";
import { mockChatService } from "../services/mock-chat-service";

export function useChat() {
  const state = useAppSelector((state) => state.rootReducer.chat);
  const dispatch = useAppDispatch();
  const conversations = state.conversations;
  const activeConversationId = state.activeConversationId;
  const handleSend = async (message: string) => {
    const conversationId = activeConversationId ?? crypto.randomUUID();
    const now = new Date().toISOString();
    const userMessage: Message = {
      id: crypto.randomUUID(),
      conversationId,
      role: "user",
      content: message,
      createdAt: now,
    };

    dispatch(send_message({ message: userMessage, title: message }));

    const response = await mockChatService({
      id: crypto.randomUUID(),
      conversationId: conversationId,
      content: message,
    });

    dispatch(response_success({ response }));
  };

  const handleSelect = (payload: { id: string }) => {
    dispatch(select_conversation(payload));
  };

  const handleCreate = () => {
    dispatch(create_conversation());
  };

  return {
    conversations,
    activeConversationId,
    handleSelect,
    handleCreate,
    handleSend,
  };
}
