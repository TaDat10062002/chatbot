import { combineReducers } from "@reduxjs/toolkit";
import chatReducer from "@/src/features/chat/slice/chat.slice";

export const rootReducer = combineReducers({
  chat: chatReducer,
});
