import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  conversation_added,
  conversation_deleted,
} from "@/src/features/conversations/slice/conversations.slice";

interface ChatState {
  activeConversationId: string | null;
}

const initialState: ChatState = { activeConversationId: null };

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    conversation_selected(state, action: PayloadAction<string>) {
      state.activeConversationId = action.payload;
    },
    start_new_conversation(state) {
      state.activeConversationId = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(conversation_added, (state, action) => {
      state.activeConversationId = action.payload.id;
    });
    builder.addCase(conversation_deleted, (state, action) => {
      if (state.activeConversationId === action.payload)
        state.activeConversationId = null;
    });
  },
});

export const { conversation_selected, start_new_conversation } =
  chatSlice.actions;
export default chatSlice.reducer;
