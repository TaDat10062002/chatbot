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
import { Conversation, Message, Role } from "../type";
import axios from "axios";
import { contextBuilder } from "@/src/service/context-builder";

export type ChatMessage = {
  role: Role;
  content: string;
};

function getHistoryConversation(
  conversation: Conversation,
): ChatMessage[] | null {
  if (!conversation) return null;
  return conversation.messages
    .filter((message) => {
      const isValidRole =
        message.role === "user" || message.role === "assistant";
      // Kiểm tra content tồn tại và không rỗng sau khi trim khoảng trắng
      const isValidContent =
        typeof message.content === "string" &&
        message.content.trim().length > 0;

      return isValidRole && isValidContent;
    })
    .map((message) => ({
      role: message.role,
      content: message.content,
    }));
}

export function useChat() {
  const state = useAppSelector((state) => state.rootReducer.chat);
  const dispatch = useAppDispatch();
  const conversations = state.conversations;
  const activeConversationId = state.activeConversationId;
  const conversationId = activeConversationId ?? crypto.randomUUID();

  const conversation = conversations.find(
    (conversation) => conversation.id === activeConversationId,
  );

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

      const history = conversation ? getHistoryConversation(conversation) : [];

      const messages = contextBuilder(history, message);

      const response = await axios.post(
        "/api/chat",
        {
          messages: messages
            ? messages
            : [{ role: "user", content: message.trim() }],
        },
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
