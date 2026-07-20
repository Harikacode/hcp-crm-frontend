import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "../api/client";

export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async ({ sessionId, message, hcpId }) => api.sendChatMessage(sessionId, message, hcpId)
);

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    sessionId: `session-${Date.now()}`,
    messages: [], // {role, content, tool_calls}
    sending: false,
  },
  reducers: {
    pushUserMessage(state, action) {
      state.messages.push({ role: "user", content: action.payload });
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state) => {
        state.sending = true;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.sending = false;
        state.messages.push({
          role: "assistant",
          content: action.payload.reply,
          tool_calls: action.payload.tool_calls,
        });
      })
      .addCase(sendMessage.rejected, (state) => {
        state.sending = false;
        state.messages.push({ role: "assistant", content: "Sorry, something went wrong." });
      });
  },
});

export const { pushUserMessage } = chatSlice.actions;
export default chatSlice.reducer;
