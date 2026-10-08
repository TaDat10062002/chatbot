import { useAppDispatch, useAppSelector } from "@/src/redux/hook";
import {
  create_conversation,
  response_error,
  response_success,
  retry_response,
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
  const conversationId = activeConversationId ?? crypto.randomUUID();

  const handleSend = async (message: string) => {
    try {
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
        // shouldFail: true,
      });

      dispatch(response_success({ response }));
    } catch (error) {
      dispatch(
        response_error({
          conversationId: conversationId,
          error:
            error instanceof Error
              ? error.message
              : "Đã xảy ra lỗi không xác định",
        }),
      );
    }
  };

  const handleCreate = () => {
    dispatch(create_conversation());
  };

  const handleSelect = (payload: { id: string }) => {
    dispatch(select_conversation(payload));
  };

  const handleRetry = async (payload: { id: string | null }) => {
    try {
      dispatch(retry_response({ id: conversationId }));
      const conversation = conversations.find(
        (conversation) => conversation.id === payload.id,
      );
      const lastPrompt = conversation?.messages.findLast(
        (message) => message.role === "user",
      );
      if (!conversation || !lastPrompt) {
        return;
      }
      const response = await mockChatService({
        id: crypto.randomUUID(),
        conversationId: conversationId,
        content: lastPrompt.content,
        // shouldFail: false,
      });
      dispatch(response_success({ response }));
    } catch (error) {
      dispatch(
        response_error({
          conversationId: conversationId,
          error:
            error instanceof Error
              ? error.message
              : "Đã xảy ra lỗi không xác định",
        }),
      );
    }
  };

  return {
    conversations,
    activeConversationId,
    handleCreate,
    handleSelect,
    handleSend,
    handleRetry,
  };
}
