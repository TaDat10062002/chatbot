import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/src/redux/hook";
import {
  AssistantResponse,
  response_error,
  response_success,
  retry_response,
  select_conversation,
  send_message,
  start_new_conversation,
} from "@/src/redux/slices/chat/chat.slice";
import { Message } from "../type";
import { mockChatService } from "../services/mock-chat-service";
import axios from "axios";

export function useChat() {
  const state = useAppSelector((state) => state.rootReducer.chat);
  const dispatch = useAppDispatch();
  const conversations = state.conversations;
  const activeConversationId = state.activeConversationId;
  const conversationId = activeConversationId ?? crypto.randomUUID();

  const handleSend = async (message: string) => {
    const now = new Date().toISOString();
    const userMessage: Message = {
      id: crypto.randomUUID(),
      conversationId,
      role: "user",
      content: message,
      createdAt: now,
    };
    try {
      dispatch(send_message({ message: userMessage, title: message }));

      const response = await axios.post(
        "/api/chat",
        { message: message.trim() },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      const payload: AssistantResponse = {
        id: crypto.randomUUID(),
        conversationId: conversationId,
        content: response.data.data.answer,
        role: "assistant",
        createdAt: now,
      };

      dispatch(response_success({ payload }));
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
      const now = new Date().toISOString();
      dispatch(retry_response({ id: conversationId }));

      const response = await axios.post(
        "/api/chat",
        { message: lastPrompt.content.trim() },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      const payload: AssistantResponse = {
        id: crypto.randomUUID(),
        conversationId: conversationId,
        content: response.data.data.answer,
        role: "assistant",
        createdAt: now,
      };

      dispatch(response_success({ payload }));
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
