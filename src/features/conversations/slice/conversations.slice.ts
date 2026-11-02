import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Conversation } from "../types";

type LoadStatus = "idle" | "loading" | "loaded" | "error";

interface ConversationsState {
  conversations: Conversation[];
  listStatus: LoadStatus;
  listError: string | null;
  nextCursor: string | null;
  hasMore: boolean;
  listPagesLoaded: number;
  pendingActivity: Record<string, string>;
}

const initialState: ConversationsState = {
  conversations: [],
  listStatus: "idle",
  listError: null,
  nextCursor: null,
  hasMore: true,
  listPagesLoaded: 0,
  pendingActivity: {},
};

function sortConversations(state: ConversationsState) {
  state.conversations.sort((a, b) => {
    const aPending = Boolean(state.pendingActivity[a.id]);
    const bPending = Boolean(state.pendingActivity[b.id]);
    if (aPending !== bPending) return aPending ? -1 : 1;
    return b.updatedAt.localeCompare(a.updatedAt) || b.id.localeCompare(a.id);
  });
}

function mergeConversations(
  state: ConversationsState,
  incomingList: Conversation[],
) {
  for (const incoming of incomingList) {
    const existing = state.conversations.find(
      (item) => item.id === incoming.id,
    );
    if (existing) {
      existing.title = incoming.title;
      existing.createdAt = incoming.createdAt;
      if (!state.pendingActivity[incoming.id])
        existing.updatedAt = incoming.updatedAt;
    } else state.conversations.push(incoming);
  }
  sortConversations(state);
}

const conversationsSlice = createSlice({
  name: "conversations",
  initialState,
  reducers: {
    list_started(state) {
      state.listStatus = "loading";
      state.listError = null;
    },
    list_received(
      state,
      action: PayloadAction<{
        conversations: Conversation[];
        cursor: string | null;
        nextCursor: string | null;
        hasMore: boolean;
      }>,
    ) {
      mergeConversations(state, action.payload.conversations);
      state.nextCursor = action.payload.nextCursor;
      state.hasMore = action.payload.hasMore;
      state.listPagesLoaded = action.payload.cursor
        ? state.listPagesLoaded + 1
        : 1;
      state.listStatus = "loaded";
    },
    list_refreshed(
      state,
      action: PayloadAction<{
        conversations: Conversation[];
        nextCursor: string | null;
        hasMore: boolean;
        reconcileConversationId?: string;
      }>,
    ) {
      if (action.payload.reconcileConversationId) {
        delete state.pendingActivity[action.payload.reconcileConversationId];
      }
      mergeConversations(state, action.payload.conversations);
      if (state.listPagesLoaded <= 1) {
        state.nextCursor = action.payload.nextCursor;
        state.hasMore = action.payload.hasMore;
      }
      if (state.listPagesLoaded === 0) state.listPagesLoaded = 1;
      state.listStatus = "loaded";
      state.listError = null;
    },
    list_failed(state, action: PayloadAction<string>) {
      state.listStatus = "error";
      state.listError = action.payload;
    },
    list_refresh_failed(state, action: PayloadAction<string>) {
      if (state.listStatus === "loading")
        state.listStatus = state.listPagesLoaded > 0 ? "loaded" : "error";
      state.listError = action.payload;
    },
    conversation_added(state, action: PayloadAction<Conversation>) {
      if (!state.conversations.some((item) => item.id === action.payload.id)) {
        state.conversations.unshift(action.payload);
      }
    },
    conversation_activity_started(
      state,
      action: PayloadAction<{ id: string; updatedAt: string }>,
    ) {
      const conversation = state.conversations.find(
        (item) => item.id === action.payload.id,
      );
      if (!conversation) return;
      state.pendingActivity[action.payload.id] ??= conversation.updatedAt;
      conversation.updatedAt = action.payload.updatedAt;
      sortConversations(state);
    },
    conversation_activity_rejected(state, action: PayloadAction<string>) {
      const previousUpdatedAt = state.pendingActivity[action.payload];
      if (!previousUpdatedAt) return;
      const conversation = state.conversations.find(
        (item) => item.id === action.payload,
      );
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
    conversation_renamed(
      state,
      action: PayloadAction<{ id: string; title: string; updatedAt: string }>,
    ) {
      const conversation = state.conversations.find(
        (item) => item.id === action.payload.id,
      );
      if (conversation) {
        conversation.title = action.payload.title;
        conversation.updatedAt = action.payload.updatedAt;
        sortConversations(state);
      }
    },
    conversation_deleted(state, action: PayloadAction<string>) {
      state.conversations = state.conversations.filter(
        (item) => item.id !== action.payload,
      );
      delete state.pendingActivity[action.payload];
    },
  },
});

export const {
  list_started,
  list_received,
  list_refreshed,
  list_failed,
  list_refresh_failed,
  conversation_added,
  conversation_activity_started,
  conversation_activity_rejected,
  conversation_activity_finished,
  conversation_loaded,
  conversation_renamed,
  conversation_deleted,
} = conversationsSlice.actions;
export default conversationsSlice.reducer;
