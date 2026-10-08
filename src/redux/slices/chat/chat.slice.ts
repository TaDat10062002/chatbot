import { mockConversations } from "@/src/features/chat/data/mock-conversation";
import { Conversation, Message } from "@/src/features/chat/type";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type ConversationState = {
  conversations: Conversation[];
  activeConversationId: string | null;
};

type SendMessagePayload = {
  message: Message;
  title: string;
};

const initialState: ConversationState = {
  conversations: mockConversations,
  activeConversationId: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    create_conversation: (state: ConversationState) => {
      return {
        ...state,
        activeConversationId: null,
      };
    },
    select_conversation: (
      state: ConversationState,
      action: PayloadAction<{ id: string }>,
    ) => {
      const { id } = action.payload;

      if (!id) {
        return state;
      }

      return {
        ...state,
        activeConversationId: id,
      };
    },
    send_message: (
      state: ConversationState,
      action: PayloadAction<SendMessagePayload>,
    ) => {
      const { message, title } = action.payload;

      // Nếu conversation đã tồn tại, nối tin nhắn mới vào lịch sử hiện có.
      const existingConversation = state.conversations.find(
        (conversation) => conversation.id === message.conversationId,
      );

      if (existingConversation) {
        return {
          ...state,
          conversations: state.conversations.map((conversation) =>
            conversation.id === message.conversationId
              ? {
                  ...conversation,
                  messages: [...conversation.messages, message],
                  status: "loading" as const,
                  error: null,
                  updatedAt: message.createdAt,
                }
              : conversation,
          ),
          activeConversationId: message.conversationId,
        };
      }

      // Nếu chưa có conversation, tin nhắn này là tin nhắn đầu tiên của cuộc trò chuyện mới.
      const conversation: Conversation = {
        id: message.conversationId,
        title,
        messages: [message],
        status: "loading",
        error: null,
        createdAt: message.createdAt,
        updatedAt: message.createdAt,
      };

      return {
        ...state,
        conversations: [...state.conversations, conversation],
        activeConversationId: conversation.id,
      };
    },
    response_success: (
      state: ConversationState,
      action: PayloadAction<{ response: Message }>,
    ) => {
      const { response } = action.payload;

      return {
        ...state,
        conversations: state.conversations.map((conversation) =>
          conversation.id === response.conversationId
            ? {
                ...conversation,
                messages: [...conversation.messages, response],
                status: "idle" as const,
                updatedAt: response.createdAt,
              }
            : conversation,
        ),
      };
    },
    response_error: (
      state: ConversationState,
      action: PayloadAction<{ conversationId: string; error: string }>,
    ) => {
      const { conversationId, error } = action.payload;

      const conversation = state.conversations.find(
        (item) => item.id === conversationId,
      );

      if (conversation) {
        conversation.status = "error";
        conversation.error = error;
      }
    },
    retry_response: (
      state: ConversationState,
      action: PayloadAction<{ id: string }>,
    ) => {
      const { id } = action.payload;

      const conversation = state.conversations.find(
        (conversation) => conversation.id === id,
      );

      if (!conversation) return;

      conversation.status = "loading";
      conversation.error = null;
    },
  },
});

export const {
  create_conversation,
  select_conversation,
  send_message,
  response_success,
  response_error,
  retry_response,
} = chatSlice.actions;
export default chatSlice.reducer;
