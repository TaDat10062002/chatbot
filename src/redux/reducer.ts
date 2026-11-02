import { combineReducers } from "@reduxjs/toolkit";
import chatReducer from "@/src/features/chat/slice/chat.slice";
import conversationsReducer from "@/src/features/conversations/slice/conversations.slice";
import messagesReducer from "@/src/features/messages/slice/messages.slice";

export const rootReducer = combineReducers({
  chat: chatReducer,
  conversations: conversationsReducer,
  messages: messagesReducer,
});
