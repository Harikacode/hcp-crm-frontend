import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "../api/client";

export const loadHcps = createAsyncThunk("interactions/loadHcps", async () => api.fetchHcps());

export const loadInteractions = createAsyncThunk(
  "interactions/loadInteractions",
  async (hcpId) => api.fetchInteractions(hcpId)
);

export const submitStructuredInteraction = createAsyncThunk(
  "interactions/submitStructured",
  async (payload, { dispatch }) => {
    const result = await api.createInteractionStructured(payload);
    dispatch(loadInteractions(payload.hcp_id));
    return result;
  }
);

const interactionSlice = createSlice({
  name: "interactions",
  initialState: {
    hcps: [],
    selectedHcpId: null,
    list: [],
    lastResult: null,
    status: "idle",
  },
  reducers: {
    selectHcp(state, action) {
      state.selectedHcpId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadHcps.fulfilled, (state, action) => {
        state.hcps = action.payload;
        if (!state.selectedHcpId && action.payload.length) {
          state.selectedHcpId = action.payload[0].id;
        }
      })
      .addCase(loadInteractions.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(submitStructuredInteraction.pending, (state) => {
        state.status = "loading";
      })
      .addCase(submitStructuredInteraction.fulfilled, (state, action) => {
        state.status = "idle";
        state.lastResult = action.payload;
      });
  },
});

export const { selectHcp } = interactionSlice.actions;
export default interactionSlice.reducer;
