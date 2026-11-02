import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Conversation, Message } from "@/src/features/chat/type";

type LoadStatus = "idle" | "loading" | "loaded" | "error";
interface ChatState {
  conversations: Conversation[];
  activeConversationId: string | null;
  listStatus: LoadStatus;
  listError: string | null;
  nextCursor: string | null;
  hasMore: boolean;
  listPagesLoaded: number;
  pendingActivity: Record<string, string>;
  messageStatus: Record<string, LoadStatus>;
  messageError: Record<string, string | null>;
  messageCursor: Record<string, string | null>;
  hasOlderMessages: Record<string, boolean>;
  olderMessageStatus: Record<string, LoadStatus>;
  olderMessageError: Record<string, string | null>;
}
const initialState: ChatState = {
  conversations: [], activeConversationId: null, listStatus: "idle",
  listError: null, nextCursor: null, hasMore: true,
  listPagesLoaded: 0,
  pendingActivity: {},
  messageStatus: {}, messageError: {},
  messageCursor: {}, hasOlderMessages: {},
  olderMessageStatus: {}, olderMessageError: {},
};
function sortConversations(state: ChatState) {
  state.conversations.sort((a, b) => {
    const aPending = Boolean(state.pendingActivity[a.id]);
    const bPending = Boolean(state.pendingActivity[b.id]);
    if (aPending !== bPending) return aPending ? -1 : 1;
    return b.updatedAt.localeCompare(a.updatedAt) || b.id.localeCompare(a.id);
  });
}
const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    list_started(state) { state.listStatus = "loading"; state.listError = null; },
    list_received(state, action: PayloadAction<{ conversations: Conversation[]; cursor: string | null; nextCursor: string | null; hasMore: boolean }>) {
      for (const incoming of action.payload.conversations) {
        const existing = state.conversations.find((item) => item.id === incoming.id);
        if (existing) {
          existing.title = incoming.title;
          existing.createdAt = incoming.createdAt;
          if (!state.pendingActivity[incoming.id]) existing.updatedAt = incoming.updatedAt;
        } else state.conversations.push(incoming);
      }
      sortConversations(state);
      state.nextCursor = action.payload.nextCursor;
      state.hasMore = action.payload.hasMore;
      state.listPagesLoaded = action.payload.cursor ? state.listPagesLoaded + 1 : 1;
      state.listStatus = "loaded";
    },
    list_refreshed(state, action: PayloadAction<{ conversations: Conversation[]; nextCursor: string | null; hasMore: boolean; reconcileConversationId?: string }>) {
      if (action.payload.reconcileConversationId) delete state.pendingActivity[action.payload.reconcileConversationId];
      for (const incoming of action.payload.conversations) {
        const existing = state.conversations.find((item) => item.id === incoming.id);
        if (existing) {
          existing.title = incoming.title;
          existing.createdAt = incoming.createdAt;
          if (!state.pendingActivity[incoming.id]) existing.updatedAt = incoming.updatedAt;
        } else state.conversations.push(incoming);
      }
      sortConversations(state);
      if (state.listPagesLoaded <= 1) {
        state.nextCursor = action.payload.nextCursor;
        state.hasMore = action.payload.hasMore;
      }
      if (state.listPagesLoaded === 0) state.listPagesLoaded = 1;
      state.listStatus = "loaded";
      state.listError = null;
    },
    list_failed(state, action: PayloadAction<string>) { state.listStatus = "error"; state.listError = action.payload; },
    list_refresh_failed(state, action: PayloadAction<string>) {
      if (state.listStatus === "loading") state.listStatus = "error";
      state.listError = action.payload;
    },
    conversation_added(state, action: PayloadAction<Conversation>) {
      if (!state.conversations.some((item) => item.id === action.payload.id)) state.conversations.unshift(action.payload);
      state.activeConversationId = action.payload.id;
      state.messageStatus[action.payload.id] = "loaded";
    },
    conversation_activity_started(state, action: PayloadAction<{ id: string; updatedAt: string }>) {
      const conversation = state.conversations.find((item) => item.id === action.payload.id);
      if (!conversation) return;
      state.pendingActivity[action.payload.id] ??= conversation.updatedAt;
      conversation.updatedAt = action.payload.updatedAt;
      sortConversations(state);
    },
    conversation_activity_rejected(state, action: PayloadAction<string>) {
      const previousUpdatedAt = state.pendingActivity[action.payload];
      if (!previousUpdatedAt) return;
      const conversation = state.conversations.find((item) => item.id === action.payload);
      if (conversation) conversation.updatedAt = previousUpdatedAt;
      delete state.pendingActivity[action.payload];
      sortConversations(state);
    },
    conversation_activity_finished(state, action: PayloadAction<string>) {
      delete state.pendingActivity[action.payload];
    },
    conversation_loaded(state, action: PayloadAction<Conversation>) {
      if (!state.conversations.some((item) => item.id === action.payload.id)) {
        state.conversations.push(action.payload);
      }
    },
    conversation_selected(state, action: PayloadAction<string>) { state.activeConversationId = action.payload; },
    start_new_conversation(state) { state.activeConversationId = null; },
    conversation_renamed(state, action: PayloadAction<{ id: string; title: string; updatedAt: string }>) {
      const conversation = state.conversations.find((item) => item.id === action.payload.id);
      if (conversation) {
        conversation.title = action.payload.title;
        conversation.updatedAt = action.payload.updatedAt;
        sortConversations(state);
      }
    },
    conversation_deleted(state, action: PayloadAction<string>) {
      state.conversations = state.conversations.filter((item) => item.id !== action.payload);
      delete state.pendingActivity[action.payload];
      delete state.messageStatus[action.payload];
      delete state.messageError[action.payload];
      delete state.messageCursor[action.payload];
      delete state.hasOlderMessages[action.payload];
      delete state.olderMessageStatus[action.payload];
      delete state.olderMessageError[action.payload];
      if (state.activeConversationId === action.payload) state.activeConversationId = null;
    },
    messages_started(state, action: PayloadAction<string>) {
      state.messageStatus[action.payload] = "loading";
      state.messageError[action.payload] = null;
    },
    messages_received(state, action: PayloadAction<{
      conversationId: string;
      messages: Message[];
      nextCursor: string | null;
      hasMore: boolean;
    }>) {
      const conversation = state.conversations.find((item) => item.id === action.payload.conversationId);
      if (conversation) conversation.messages = action.payload.messages;
      state.messageStatus[action.payload.conversationId] = "loaded";
      state.messageError[action.payload.conversationId] = null;
      state.messageCursor[action.payload.conversationId] = action.payload.nextCursor;
      state.hasOlderMessages[action.payload.conversationId] = action.payload.hasMore;
      state.olderMessageStatus[action.payload.conversationId] = "idle";
      state.olderMessageError[action.payload.conversationId] = null;
    },
    messages_failed(state, action: PayloadAction<{ conversationId: string; error: string }>) {
      state.messageStatus[action.payload.conversationId] = "error";
      state.messageError[action.payload.conversationId] = action.payload.error;
    },
    older_messages_started(state, action: PayloadAction<string>) {
      state.olderMessageStatus[action.payload] = "loading";
      state.olderMessageError[action.payload] = null;
    },
    older_messages_received(state, action: PayloadAction<{
      conversationId: string;
      cursor: string;
      messages: Message[];
      nextCursor: string | null;
      hasMore: boolean;
    }>) {
      const { conversationId, cursor, messages, nextCursor, hasMore } = action.payload;
      if (state.messageCursor[conversationId] !== cursor) return;
      const conversation = state.conversations.find((item) => item.id === conversationId);
      if (!conversation) return;
      const existingIds = new Set(conversation.messages.map((message) => message.id));
      conversation.messages = [
        ...messages.filter((message) => !existingIds.has(message.id)),
        ...conversation.messages,
      ];
      state.messageCursor[conversationId] = nextCursor;
      state.hasOlderMessages[conversationId] = hasMore;
      state.olderMessageStatus[conversationId] = "loaded";
    },
    older_messages_failed(state, action: PayloadAction<{ conversationId: string; cursor: string; error: string }>) {
      if (state.messageCursor[action.payload.conversationId] !== action.payload.cursor) return;
      state.olderMessageStatus[action.payload.conversationId] = "error";
      state.olderMessageError[action.payload.conversationId] = action.payload.error;
    },
    user_message_added(state, action: PayloadAction<Message>) {
      state.conversations.find((item) => item.id === action.payload.conversationId)?.messages.push(action.payload);
    },
    assistant_started(state, action: PayloadAction<Message>) {
      state.conversations.find((item) => item.id === action.payload.conversationId)?.messages.push(action.payload);
    },
    assistant_delta(state, action: PayloadAction<{ conversationId: string; messageId: string; delta: string }>) {
      const message = state.conversations.find((item) => item.id === action.payload.conversationId)
        ?.messages.find((item) => item.id === action.payload.messageId);
      if (message?.status === "streaming") message.content += action.payload.delta;
    },
    assistant_completed(state, action: PayloadAction<{ conversationId: string; messageId: string }>) {
      const message = state.conversations.find((item) => item.id === action.payload.conversationId)
        ?.messages.find((item) => item.id === action.payload.messageId);
      if (message) message.status = "completed";
    },
    assistant_failed(state, action: PayloadAction<{ conversationId: string; messageId: string; error: string }>) {
      const message = state.conversations.find((item) => item.id === action.payload.conversationId)
        ?.messages.find((item) => item.id === action.payload.messageId);
      if (message) { message.status = "failed"; message.error = { message: action.payload.error }; }
    },
    assistant_retry_started(state, action: PayloadAction<{ conversationId: string; messageId: string }>) {
      const message = state.conversations.find((item) => item.id === action.payload.conversationId)
        ?.messages.find((item) => item.id === action.payload.messageId);
      if (message) { message.content = ""; message.status = "streaming"; message.error = undefined; }
    },
    message_edit_started(state, action: PayloadAction<{ conversationId: string; messageId: string; content: string; assistant: Message }>) {
      const conversation = state.conversations.find((item) => item.id === action.payload.conversationId);
      if (!conversation) return;
      const index = conversation.messages.findIndex((item) => item.id === action.payload.messageId);
      if (index < 0) return;
      conversation.messages[index].content = action.payload.content;
      conversation.messages = [...conversation.messages.slice(0, index + 1), action.payload.assistant];
    },
  },
});
export const {
  list_started, list_received, list_refreshed, list_failed, list_refresh_failed,
  conversation_added, conversation_activity_started, conversation_activity_rejected,
  conversation_activity_finished, conversation_loaded, conversation_selected,
  start_new_conversation, conversation_renamed, conversation_deleted,
  messages_started, messages_received, messages_failed,
  older_messages_started, older_messages_received, older_messages_failed,
  user_message_added,
  assistant_started, assistant_delta, assistant_completed, assistant_failed, assistant_retry_started,
  message_edit_started,
} = chatSlice.actions;
export default chatSlice.reducer;
