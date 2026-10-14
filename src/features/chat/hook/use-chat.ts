import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/src/redux/hook";
import {
  response_error,
  response_success,
  retry_response,
  select_conversation,
  send_message,
  start_new_conversation,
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
    const reqId = crypto.randomUUID();
    const now = new Date().toISOString();
    const userMessage: Message = {
      id: crypto.randomUUID(),
      conversationId,
      role: "user",
      content: message,
      createdAt: now,
    };
    try {
      dispatch(send_message({ reqId: reqId, message: userMessage, title: message }));

      const response = await mockChatService({
        reqId: reqId,
        id: crypto.randomUUID(),
        conversationId: conversationId,
        content: message,
        shouldFail: false,
      });

      dispatch(response_success({ response }));
    } catch (error) {
      dispatch(
        response_error({
          reqId: reqId,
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
    dispatch(start_new_conversation());
  };

  const handleSelect = useCallback(
    (payload: { id: string }): void => {
      dispatch(select_conversation({ conversationId: payload.id }));
    },
    [dispatch],
  );

  const handleRetry = async () => {
    const reqId = crypto.randomUUID();

    const conversation = conversations.find(
      (conversation) => conversation.id === conversationId,
    );
    const lastPrompt = conversation?.messages.findLast(
      (message) => message.role === "user",
    );
    if (!conversation || !lastPrompt) {
      return;
    }

    try {
      dispatch(retry_response({ reqId, id: conversationId }));
      const response = await mockChatService({
        reqId,
        id: crypto.randomUUID(),
        conversationId,
        content: lastPrompt.content,
        shouldFail: false,
      });

      dispatch(response_success({ response }));
    } catch (error) {
      dispatch(
        response_error({
          reqId: reqId,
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
