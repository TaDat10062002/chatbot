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
    create_conversation: (
      state: ConversationState,
      action: PayloadAction<void>,
    ) => {
      return {
        ...state,
        activeConversationId: action.payload ?? null,
      };
    },
    select_conversation: (
      state: ConversationState,
      action: PayloadAction<{ id: string }>,
    ) => {
      const { id } = action.payload;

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
        activeConversationId: response.conversationId,
      };
    },
  },
});

export const {
  create_conversation,
  response_success,
  select_conversation,
  send_message,
} = chatSlice.actions;
export default chatSlice.reducer;
