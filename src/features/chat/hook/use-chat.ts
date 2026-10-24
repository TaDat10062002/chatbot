import { useCallback, useRef } from "react";
import axios from "axios";
import { useAppDispatch, useAppSelector } from "@/src/redux/hook";
import {
  append_assistant_delta,
  complete_assistant_response,
  continue_assistant_response,
  response_error,
  retry_response,
  select_conversation,
  send_message,
  start_assistant_response,
  start_new_conversation,
  stop_assistant_response,
} from "@/src/redux/slices/chat/chat.slice";
import {
  type ChatApiErrorResponse,
  type Conversation,
  type Message,
  type Role,
} from "../type";
import { contextBuilder } from "@/src/service/context-builder";
import { streamChat } from "../services/create-stream-chat";
import { continueContextBuilder } from "@/src/service/continue-context-builder";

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
  const controllerRef = useRef<AbortController | null>(null);

  //TODO Khi user continue, AI đã trả lời, nhưng tạo thêm 1 bubble message và không có trả lời dở những phần còn lại

  // hàm request chung + api thật, trả về success hoặc response
  const requestAssistantResponse = async (
    message: Message,
    messageHistory: ChatMessage[],
    options?: {
      assistantMessageId?: string;
      createAssistantMessage: boolean;
    },
  ): Promise<void> => {
    const assistantMessageId = crypto.randomUUID();
    const now = new Date().toISOString();

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      // cho send, và retry
      if (options?.createAssistantMessage) {
        dispatch(
          start_assistant_response({
            conversationId: message.conversationId,
            assistantMessageId,
            createdAt: now,
          }),
        );

        const messages = contextBuilder(messageHistory, message);

        // nhận stream từ API và lắng nghe sự kiện delta, dispatch vào redux content += delta
        await streamChat(messages, controllerRef.current.signal, (delta) => {
          const payload = {
            conversationId: message.conversationId,
            assistantMessageId,
            delta,
          };
          dispatch(append_assistant_delta(payload));
        });

        dispatch(
          complete_assistant_response({
            conversationId: message.conversationId,
            userMessageId: message.id,
            assistantMessageId,
          }),
        );
        return;
      }

      // cho stop generation
      dispatch(continue_assistant_response({ conversationId }));
      const messages = continueContextBuilder(messageHistory, message);
      let isFirstContinuationDelta = true;

      // nhận stream từ API và lắng nghe sự kiện delta, dispatch vào redux content += delta
      await streamChat(messages, controllerRef.current.signal, (delta) => {
        let continuationDelta = delta;

        if (isFirstContinuationDelta && delta.length > 0) {
          isFirstContinuationDelta = false;

          // khi trả về thông tin tiếp theo tự thêm khoảng cách
          const needsSeparator =
            message.content.length > 0 &&
            !/\s$/.test(message.content) &&
            !/^[\s.,!?;:)\]}]/.test(delta);

          if (needsSeparator) {
            continuationDelta = ` ${delta}`;
          }
        }

        const payload = {
          conversationId: message.conversationId,
          assistantMessageId: String(options?.assistantMessageId),
          delta: continuationDelta,
        };
        dispatch(append_assistant_delta(payload));
      });

      dispatch(
        complete_assistant_response({
          conversationId: message.conversationId,
          userMessageId: message.id,
          assistantMessageId,
        }),
      );
    } catch (error) {
      // abort() được gọi khi người dùng bấm Stop, nên đây không phải lỗi API.
      // Thoát sớm để response_error không ghi đè trạng thái thành "failed".
      if (controller.signal.aborted) return;

      dispatch(
        response_error({
          conversationId: message.conversationId,
          userMessageId: message.id,
          assistantMessageId,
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

    await requestAssistantResponse(userMessage, history, {
      createAssistantMessage: true,
    });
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

  const handleStop = () => {
    const controller = controllerRef.current;
    controller?.abort();
    dispatch(stop_assistant_response({ conversationId }));
  };

  const handleContinue = async () => {
    const conversation = conversations.find(
      (conversation) => conversation.id === activeConversationId,
    );

    const lastAssistantMessage = conversation?.messages.findLast(
      (message) => message.role === "assistant",
    );

    if (!lastAssistantMessage) return;

    await requestAssistantResponse(lastAssistantMessage, history, {
      assistantMessageId: lastAssistantMessage?.id,
      createAssistantMessage: false,
    });
  };

  return {
    conversations,
    activeConversationId,
    handleCreate,
    handleSelect,
    handleSend,
    handleRetry,
    handleStop,
    handleContinue,
  };
}
