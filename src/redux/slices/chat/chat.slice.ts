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

type ResponseSuccessPayload = {
  conversationId: string;
  messageId: string;
  payload: AssistantResponse;
};

type ResponseErrorPayload = {
  conversationId: string;
  messageId: string;
  error: string;
};

type RetryResponsePayload = {
  conversationId: string;
  messageId: string;
};

type SelectConversationPayload = {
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
    send_message: (
      state: ConversationState,
      action: PayloadAction<SendMessagePayload>,
    ) => {
      const { message, title } = action.payload;
      const existingConversation = state.conversations.find(
        (item) => item.id === message.conversationId,
      );

      if (existingConversation) {
        existingConversation.messages.push(message);
        existingConversation.updatedAt = message.createdAt;

        return;
      }

      state.conversations.push({
        id: message.conversationId,
        title,
        messages: [message],
        createdAt: message.createdAt,
        updatedAt: message.createdAt,
      });

      state.activeConversationId = message.conversationId;
    },
    response_success: (
      state: ConversationState,
      action: PayloadAction<ResponseSuccessPayload>,
    ) => {
      const { conversationId, messageId, payload } = action.payload;
      const conversation = state.conversations.find(
        (item) => item.id === conversationId,
      );

      if (!conversation) return;

      updateMessageStatus(conversation, messageId, "completed");
      conversation.messages.push(payload);
      conversation.updatedAt = payload.createdAt;
    },
    response_error: (
      state: ConversationState,
      action: PayloadAction<ResponseErrorPayload>,
    ) => {
      const { conversationId, messageId, error } = action.payload;
      const conversation = state.conversations.find(
        (item) => item.id === conversationId,
      );

      if (conversation) {
        updateMessageStatus(conversation, messageId, "failed", error);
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
      }
    },
  },
});

export const {
  start_new_conversation,
  select_conversation,
  send_message,
  response_success,
  response_error,
  retry_response,
} = chatSlice.actions;
export default chatSlice.reducer;
