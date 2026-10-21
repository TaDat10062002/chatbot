import { useCallback, useState } from "react";
import axios from "axios";
import { useAppDispatch, useAppSelector } from "@/src/redux/hook";
import {
  response_error,
  response_success,
  retry_response,
  select_conversation,
  send_message,
  start_new_conversation,
} from "@/src/redux/slices/chat/chat.slice";
import {
  type ChatApiErrorResponse,
  type Conversation,
  type Message,
  type Role,
} from "../type";
import { contextBuilder } from "@/src/service/context-builder";
import { streamChat } from "../services/create-stream-chat";

export type ChatMessage = {
  id: string;
  role: Role;
  content: string;
  createdAt: string;
};

function getHistoryConversation(conversation: Conversation): ChatMessage[] {
  return conversation.messages.map((message) => ({
    id: message.id,
    role: message.role,
    content: message.content,
    createdAt: message.createdAt,
  }));
}

function getChatErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ChatApiErrorResponse>(error)) {
    return (
      error.response?.data.error.message ??
      error.message ??
      "Đã xảy ra lỗi khi gọi dịch vụ chat"
    );
  }

  return error instanceof Error
    ? error.message
    : "Đã xảy ra lỗi không xác định";
}

export function useChat() {
  const state = useAppSelector((appState) => appState.rootReducer.chat);
  const dispatch = useAppDispatch();
  const { conversations, activeConversationId } = state;
  const conversationId = activeConversationId ?? crypto.randomUUID();
  const conversation = conversations.find(
    (item) => item.id === activeConversationId,
  );
  const history = conversation ? getHistoryConversation(conversation) : [];

  // hàm request chung + api thật, trả về success hoặc response
  const requestAssistantResponse = async (
    message: Message,
    messageHistory: ChatMessage[],
  ): Promise<void> => {
    try {
      // const response = await axios.post<ChatApiResponse>(
      //   "/api/chat",
      //   { messages: contextBuilder(messageHistory, message) },
      //   { headers: { "Content-Type": "application/json" } },
      // );

      const messages = contextBuilder(messageHistory, message);

      await streamChat(messages, (answer) => {
        console.log(answer);
      });

      // console.log(answer);
      // const payload: AssistantResponse = {
      //   id: crypto.randomUUID(),
      //   conversationId: message.conversationId,
      //   content: response.data.data.answer,
      //   role: "assistant",
      //   createdAt: new Date().toISOString(),
      //   status: "completed",
      // };

      // dispatch(
      //   response_success({
      //     conversationId: message.conversationId,
      //     messageId: message.id,
      //     payload,
      //   }),
      // );
    } catch (error) {
      dispatch(
        response_error({
          conversationId: message.conversationId,
          messageId: message.id,
          error: getChatErrorMessage(error),
        }),
      );
    }
  };

  // hàm send gọi request + dispatch action
  const handleSend = async (content: string): Promise<void> => {
    const now = new Date().toISOString();
    const userMessage: Message = {
      id: crypto.randomUUID(),
      conversationId,
      role: "user",
      status: "pending",
      content,
      createdAt: now,
    };

    dispatch(send_message({ message: userMessage, title: content }));
    await requestAssistantResponse(userMessage, history);
  };

  const handleCreate = (): void => {
    dispatch(start_new_conversation());
  };

  const handleSelect = useCallback(
    (payload: { id: string }): void => {
      dispatch(select_conversation({ conversationId: payload.id }));
    },
    [dispatch],
  );

  // hàm retry gọi request + dispatch action
  const handleRetry = async (messageId: string): Promise<void> => {
    if (!conversation) return;

    const messageIndex = conversation.messages.findIndex(
      (message) => message.id === messageId,
    );
    const message = conversation.messages[messageIndex];

    if (
      messageIndex === -1 ||
      !message ||
      message.role !== "user" ||
      message.status !== "failed"
    ) {
      return;
    }

    dispatch(
      retry_response({
        conversationId: conversation.id,
        messageId,
      }),
    );

    await requestAssistantResponse(
      message,
      getHistoryConversation({
        ...conversation,
        messages: conversation.messages.slice(0, messageIndex),
      }),
    );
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
