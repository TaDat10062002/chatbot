import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  conversation_added,
  conversation_deleted,
} from "@/src/features/conversations/slice/conversations.slice";
import type { Message } from "../types";

type LoadStatus = "idle" | "loading" | "loaded" | "error";

interface MessagesState {
  byConversationId: Record<string, Message[]>;
  status: Record<string, LoadStatus>;
  error: Record<string, string | null>;
  notFound: Record<string, boolean>;
  cursor: Record<string, string | null>;
  hasOlder: Record<string, boolean>;
  olderStatus: Record<string, LoadStatus>;
  olderError: Record<string, string | null>;
}

const initialState: MessagesState = {
  byConversationId: {},
  status: {},
  error: {},
  notFound: {},
  cursor: {},
  hasOlder: {},
  olderStatus: {},
  olderError: {},
};

function findMessage(
  state: MessagesState,
  conversationId: string,
  messageId: string,
) {
  return state.byConversationId[conversationId]?.find(
    (message) => message.id === messageId,
  );
}

const messagesSlice = createSlice({
  name: "messages",
  initialState,
  reducers: {
    messages_started(state, action: PayloadAction<string>) {
      state.status[action.payload] = "loading";
      state.error[action.payload] = null;
      state.notFound[action.payload] = false;
    },
    messages_received(
      state,
      action: PayloadAction<{
        conversationId: string;
        messages: Message[];
        nextCursor: string | null;
        hasMore: boolean;
      }>,
    ) {
      const { conversationId, messages, nextCursor, hasMore } = action.payload;
      state.byConversationId[conversationId] = messages;
      state.status[conversationId] = "loaded";
      state.error[conversationId] = null;
      state.notFound[conversationId] = false;
      state.cursor[conversationId] = nextCursor;
      state.hasOlder[conversationId] = hasMore;
      state.olderStatus[conversationId] = "idle";
      state.olderError[conversationId] = null;
    },
    messages_failed(
      state,
      action: PayloadAction<{ conversationId: string; error: string; notFound?: boolean }>,
    ) {
      state.status[action.payload.conversationId] = "error";
      state.error[action.payload.conversationId] = action.payload.error;
      state.notFound[action.payload.conversationId] = action.payload.notFound ?? false;
    },
    older_messages_started(state, action: PayloadAction<string>) {
      state.olderStatus[action.payload] = "loading";
      state.olderError[action.payload] = null;
    },
    older_messages_received(
      state,
      action: PayloadAction<{
        conversationId: string;
        cursor: string;
        messages: Message[];
        nextCursor: string | null;
        hasMore: boolean;
      }>,
    ) {
      const { conversationId, cursor, messages, nextCursor, hasMore } =
        action.payload;
      if (state.cursor[conversationId] !== cursor) return;
      const current = state.byConversationId[conversationId] ?? [];
      const existingIds = new Set(current.map((message) => message.id));
      state.byConversationId[conversationId] = [
        ...messages.filter((message) => !existingIds.has(message.id)),
        ...current,
      ];
      state.cursor[conversationId] = nextCursor;
      state.hasOlder[conversationId] = hasMore;
      state.olderStatus[conversationId] = "loaded";
    },
    older_messages_failed(
      state,
      action: PayloadAction<{
        conversationId: string;
        cursor: string;
        error: string;
      }>,
    ) {
      if (state.cursor[action.payload.conversationId] !== action.payload.cursor)
        return;
      state.olderStatus[action.payload.conversationId] = "error";
      state.olderError[action.payload.conversationId] = action.payload.error;
    },
    user_message_added(state, action: PayloadAction<Message>) {
      state.byConversationId[action.payload.conversationId]?.push(
        action.payload,
      );
    },
    assistant_started(state, action: PayloadAction<Message>) {
      state.byConversationId[action.payload.conversationId]?.push(
        action.payload,
      );
    },
    assistant_delta(
      state,
      action: PayloadAction<{
        conversationId: string;
        messageId: string;
        delta: string;
      }>,
    ) {
      const message = findMessage(
        state,
        action.payload.conversationId,
        action.payload.messageId,
      );
      if (message?.status === "streaming")
        message.content += action.payload.delta;
    },
    assistant_completed(
      state,
      action: PayloadAction<{ conversationId: string; messageId: string }>,
    ) {
      const message = findMessage(
        state,
        action.payload.conversationId,
        action.payload.messageId,
      );
      if (message) message.status = "completed";
    },
    assistant_failed(
      state,
      action: PayloadAction<{
        conversationId: string;
        messageId: string;
        error: string;
      }>,
    ) {
      const message = findMessage(
        state,
        action.payload.conversationId,
        action.payload.messageId,
      );
      if (message) {
        message.status = "failed";
        message.error = { message: action.payload.error };
      }
    },
    assistant_retry_started(
      state,
      action: PayloadAction<{ conversationId: string; messageId: string }>,
    ) {
      const message = findMessage(
        state,
        action.payload.conversationId,
        action.payload.messageId,
      );
      if (message) {
        message.content = "";
        message.status = "streaming";
        message.error = undefined;
      }
    },
    message_edit_started(
      state,
      action: PayloadAction<{
        conversationId: string;
        messageId: string;
        content: string;
        assistant: Message;
      }>,
    ) {
      const messages = state.byConversationId[action.payload.conversationId];
      if (!messages) return;
      const index = messages.findIndex(
        (item) => item.id === action.payload.messageId,
      );
      if (index < 0) return;
      messages[index].content = action.payload.content;
      state.byConversationId[action.payload.conversationId] = [
        ...messages.slice(0, index + 1),
        action.payload.assistant,
      ];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(conversation_added, (state, action) => {
      state.byConversationId[action.payload.id] = [];
      state.status[action.payload.id] = "loaded";
    });
    builder.addCase(conversation_deleted, (state, action) => {
      delete state.byConversationId[action.payload];
      delete state.status[action.payload];
      delete state.error[action.payload];
      delete state.notFound[action.payload];
      delete state.cursor[action.payload];
      delete state.hasOlder[action.payload];
      delete state.olderStatus[action.payload];
      delete state.olderError[action.payload];
    });
  },
});

export const {
  messages_started,
  messages_received,
  messages_failed,
  older_messages_started,
  older_messages_received,
  older_messages_failed,
  user_message_added,
  assistant_started,
  assistant_delta,
  assistant_completed,
  assistant_failed,
  assistant_retry_started,
  message_edit_started,
} = messagesSlice.actions;
export default messagesSlice.reducer;
