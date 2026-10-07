import { combineReducers } from "@reduxjs/toolkit";
import chatReducer from "./slices/chat/chat.slice";

export const rootReducer = combineReducers({
  chat: chatReducer,
});
