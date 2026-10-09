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
  reqId: string;
};

type AssistantResponse = {
  reqId: string;
  id: string;
  conversationId: string;
  content: string;
  role: "assistant";
  createdAt: string;
};

type ResponseSuccessPayload = {
  response: AssistantResponse;
};

type ResponseErrorPayload = {
  reqId: string;
  conversationId: string;
  error: string;
};

type SelectConversationPayload = {
  conversationId: string;
};

const initialState: ConversationState = {
  conversations: mockConversations,
  activeConversationId: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    start_new_conversation: (state: ConversationState) => {
      return {
        ...state,
        activeConversationId: null,
      };
    },
    select_conversation: (
      state: ConversationState,
      action: PayloadAction<SelectConversationPayload>,
    ) => {
      const { conversationId } = action.payload;

      if (!conversationId) return;

      // kiểm tra nếu có conversation thì mới gán vào activeConversationId
      // tránh trường hợp không có conversation trong lịch sử
      const conversation = state.conversations.find(
        (conversation) => conversation.id === conversationId,
      );

      if (!conversation) {
        return state;
      }

      return {
        ...state,
        activeConversationId: conversation.id,
      };
    },
    send_message: (
      state: ConversationState,
      action: PayloadAction<SendMessagePayload>,
    ) => {
      const { reqId, message, title } = action.payload;

      // Nếu conversation đã tồn tại, nối tin nhắn mới vào lịch sử hiện có.
      const existingConversation = state.conversations.find(
        (conversation) => conversation.id === message.conversationId,
      );

      // lần lượt từng tin nhắn
      if (existingConversation?.status === "loading") return;

      if (existingConversation) {
        return {
          ...state,
          conversations: state.conversations.map((conversation) =>
            conversation.id === message.conversationId
              ? {
                  ...conversation,
                  pendingReqId: reqId,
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
        pendingReqId: reqId,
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
      action: PayloadAction<ResponseSuccessPayload>,
    ) => {
      const { response } = action.payload;

      if (!response) return;

      return {
        ...state,
        conversations: state.conversations.map((conversation) =>
          conversation.id === response.conversationId &&
          //ngăn chặn response cũ đến trễ
          conversation.pendingReqId === response.reqId
            ? {
                ...conversation,
                messages: [...conversation.messages, response],
                pendingReqId: null,
                status: "idle" as const,
                error: null,
                updatedAt: response.createdAt,
              }
            : conversation,
        ),
      };
    },
    response_error: (
      state: ConversationState,
      action: PayloadAction<ResponseErrorPayload>,
    ) => {
      const { reqId, conversationId, error } = action.payload;

      const conversation = state.conversations.find(
        (item) => item.id === conversationId,
      );

      if (conversation && conversation.pendingReqId === reqId) {
        conversation.status = "error";
        conversation.error = error;
        conversation.pendingReqId = null;
      }
    },
    retry_response: (
      state: ConversationState,
      action: PayloadAction<{ reqId: string; id: string }>,
    ) => {
      const { reqId, id } = action.payload;

      const conversation = state.conversations.find(
        (conversation) => conversation.id === id,
      );

      // tránh nơi khác dispatch action không mong muốn
      if (!conversation || conversation.status !== "error") return;

      conversation.status = "loading";
      conversation.error = null;
      conversation.pendingReqId = reqId;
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
