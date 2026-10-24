import { mockConversations } from "@/src/features/chat/data/mock-conversation";
import type {
  Conversation,
  Message,
  MessageStatus,
} from "@/src/features/chat/type";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type ConversationState = {
  conversations: Conversation[];
  activeConversationId: string | null;
};

type SendMessagePayload = {
  message: Message;
  title: string;
};

export interface AssistantResponse extends Message {
  role: "assistant";
  status: "completed";
}

type ResponseErrorPayload = {
  conversationId: string;
  userMessageId: string;
  assistantMessageId: string;
  error: string;
};

type RetryResponsePayload = {
  conversationId: string;
  messageId: string;
};

type SelectConversationPayload = {
  conversationId: string;
};

type StartAssistantResponse = {
  conversationId: string;
  assistantMessageId: string;
  createdAt: string;
};

type AppendAssistantDelta = {
  conversationId: string;
  assistantMessageId: string;
  delta: string;
};

type CompletesAssistantResponse = {
  conversationId: string;
  userMessageId: string;
  assistantMessageId: string;
};

type StopAssistantResponse = {
  conversationId: string;
};

type ContinueAssistantResponse = {
  conversationId: string;
};

const initialState: ConversationState = {
  conversations: mockConversations,
  activeConversationId: null,
};

function updateMessageStatus(
  conversation: Conversation,
  messageId: string,
  status: MessageStatus,
  error?: string,
): void {
  conversation.messages = conversation.messages.map((message) =>
    message.id === messageId
      ? {
          ...message,
          status,
          error: error ? { message: error } : undefined,
        }
      : message,
  );
}

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    start_new_conversation: (state: ConversationState) => {
      state.activeConversationId = null;
    },
    start_assistant_response: (
      state: ConversationState,
      action: PayloadAction<StartAssistantResponse>,
    ) => {
      const { conversationId, assistantMessageId, createdAt } = action.payload;

      const conversation = state.conversations.find(
        (conversation) => conversation.id === conversationId,
      );

      // cập nhật userMessage status -> submitted
      if (!conversation) return;

      const assistantMessage: Message = {
        id: assistantMessageId,
        conversationId: conversationId,
        role: "assistant",
        content: "",
        createdAt: createdAt,
        status: "streaming",
      };

      if (!assistantMessageId) return;
      conversation.messages.push(assistantMessage);
    },
    append_assistant_delta: (
      state: ConversationState,
      action: PayloadAction<AppendAssistantDelta>,
    ) => {
      const { conversationId, assistantMessageId, delta } = action.payload;

      const conversation = state.conversations.find(
        (conversation) => conversation.id === conversationId,
      );

      if (!conversation) return;

      const message = conversation.messages.find(
        (message) =>
          message.id === assistantMessageId && message.role === "assistant",
      );

      // nếu là cancelled thì sẽ không cập nhật text delta vào UI
      if (message?.status === "cancelled") return;

      // nếu status là streaming thì mới cho nối delta vào content
      if (message?.status !== "streaming") return;

      message.content += delta;
    },
    complete_assistant_response: (
      state: ConversationState,
      action: PayloadAction<CompletesAssistantResponse>,
    ) => {
      const { conversationId, userMessageId, assistantMessageId } =
        action.payload;

      const conversation = state.conversations.find(
        (conversation) => conversation.id === conversationId,
      );

      if (!conversation) return;

      const lastAssistantResponse = conversation?.messages.findLast(
        (message) => message.role === "assistant",
      );

      if (lastAssistantResponse?.status === "cancelled") {
        updateMessageStatus(conversation, assistantMessageId, "incomplete");
        return;
      }

      updateMessageStatus(conversation, userMessageId, "idle");
      updateMessageStatus(conversation, assistantMessageId, "completed");
    },
    select_conversation: (
      state: ConversationState,
      action: PayloadAction<SelectConversationPayload>,
    ) => {
      const conversation = state.conversations.find(
        (item) => item.id === action.payload.conversationId,
      );

      if (conversation) {
        state.activeConversationId = conversation.id;
      }
    },
    stop_assistant_response: (
      state: ConversationState,
      action: PayloadAction<StopAssistantResponse>,
    ) => {
      const { conversationId } = action.payload;

      const conversation = state.conversations.find(
        (conversation) => conversation.id === conversationId,
      );

      const lastAssistantResponse = conversation?.messages.findLast(
        (message) => message.role === "assistant",
      );

      if (!conversation || !lastAssistantResponse) return;

      if (lastAssistantResponse.content.trim() === "") {
        // Chưa có nội dung thì xóa bubble loading, quay về Send.
        conversation.messages = conversation.messages.filter(
          (message) => message.id !== lastAssistantResponse.id,
        );

        return;
      }

      // Đã có nội dung thì cho phép Continue.
      lastAssistantResponse.status = "incomplete";
    },
    continue_assistant_response: (
      state: ConversationState,
      action: PayloadAction<ContinueAssistantResponse>,
    ) => {
      const { conversationId } = action.payload;

      const conversation = state.conversations.find(
        (conversation) => conversation.id === conversationId,
      );

      const lastAssistantResponse = conversation?.messages.findLast(
        (message) =>
          message.role === "assistant" && message.status === "incomplete",
      );

      if (lastAssistantResponse) {
        lastAssistantResponse.status = "streaming";
      }
    },
    send_message: (
      state: ConversationState,
      action: PayloadAction<SendMessagePayload>,
    ) => {
      const { message, title } = action.payload;
      const existingConversation = state.conversations.find(
        (item) => item.id === message.conversationId,
      );

      if (existingConversation) {
        existingConversation.messages.push({ ...message, status: "submitted" });
        existingConversation.updatedAt = message.createdAt;

        return;
      }

      state.conversations.push({
        id: message.conversationId,
        title,
        messages: [{ ...message, status: "submitted" }],
        createdAt: message.createdAt,
        updatedAt: message.createdAt,
      });

      state.activeConversationId = message.conversationId;
    },
    response_error: (
      state: ConversationState,
      action: PayloadAction<ResponseErrorPayload>,
    ) => {
      const { conversationId, userMessageId, assistantMessageId, error } =
        action.payload;
      const conversation = state.conversations.find(
        (item) => item.id === conversationId,
      );

      if (conversation) {
        updateMessageStatus(conversation, userMessageId, "failed", error);
        updateMessageStatus(conversation, assistantMessageId, "failed", error);
      }
    },
    retry_response: (
      state: ConversationState,
      action: PayloadAction<RetryResponsePayload>,
    ) => {
      const { conversationId, messageId } = action.payload;
      const conversation = state.conversations.find(
        (item) => item.id === conversationId,
      );

      if (conversation) {
        updateMessageStatus(conversation, messageId, "pending");

        const userMessageIndex = conversation.messages.findIndex(
          (message) => message.id === messageId,
        );
        const assistantMessage = conversation.messages[userMessageIndex + 1];

        if (
          assistantMessage?.role === "assistant" &&
          assistantMessage.status === "failed"
        ) {
          conversation.messages.splice(userMessageIndex + 1, 1);
        }
      }
    },
  },
});

export const {
  start_new_conversation,
  start_assistant_response,
  select_conversation,
  send_message,
  response_error,
  retry_response,
  append_assistant_delta,
  complete_assistant_response,
  stop_assistant_response,
  continue_assistant_response,
} = chatSlice.actions;
export default chatSlice.reducer;
