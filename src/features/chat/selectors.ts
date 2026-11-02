import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/src/redux/store";
import type { ChatConversation } from "./types";

export const selectActiveConversationId = (state: RootState) => state.rootReducer.chat.activeConversationId;

export const selectChatConversations = createSelector(
  [
    (state: RootState) => state.rootReducer.conversations.conversations,
    (state: RootState) => state.rootReducer.messages.byConversationId,
  ],
  (conversations, messagesByConversationId): ChatConversation[] => conversations.map((conversation) => ({
    ...conversation,
    messages: messagesByConversationId[conversation.id] ?? [],
  })),
);
