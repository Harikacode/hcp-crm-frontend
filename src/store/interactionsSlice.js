import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export const sendChatMessage = createAsyncThunk(
  'interactions/sendChatMessage',
  async (message) => {
    const res = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    })
    if (!res.ok) throw new Error('Chat request failed')
    return res.json()
  }
)

export const submitInteraction = createAsyncThunk(
  'interactions/submitInteraction',
  async (formData) => {
    const res = await fetch(`${API_BASE}/interactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
    if (!res.ok) throw new Error('Failed to save interaction')
    return res.json()
  }
)

const initialState = {
  form: {
    hcp_name: '',
    interaction_type: 'Meeting',
    date: '',
    time: '',
    attendees: '',
    topics_discussed: '',
    materials_shared: [],
    samples_distributed: [],
    sentiment: 'neutral',
    outcomes: '',
    follow_up_actions: '',
  },
  aiSuggestedFollowups: [],
  chatMessages: [],
  chatLoading: false,
  submitStatus: 'idle',
  lastSavedId: null,
}

const interactionsSlice = createSlice({
  name: 'interactions',
  initialState,
  reducers: {
    updateField(state, action) {
      const { field, value } = action.payload
      state.form[field] = value
    },
    applyAiExtractedFields(state, action) {
      state.form = { ...state.form, ...action.payload }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendChatMessage.pending, (state, action) => {
        state.chatLoading = true
        state.chatMessages.push({ role: 'user', text: action.meta.arg })
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.chatLoading = false
        const { reply, tool_calls, interaction } = action.payload
        state.chatMessages.push({ role: 'assistant', text: reply, tools: tool_calls })
        if (interaction) {
          state.form = { ...state.form, ...interaction }
          state.aiSuggestedFollowups = interaction.ai_suggested_followups || []
        }
      })
      .addCase(sendChatMessage.rejected, (state, action) => {
        state.chatLoading = false
        state.chatMessages.push({ role: 'assistant', text: `Error: ${action.error.message}` })
      })
      .addCase(submitInteraction.pending, (state) => {
        state.submitStatus = 'saving'
      })
      .addCase(submitInteraction.fulfilled, (state, action) => {
        state.submitStatus = 'saved'
        state.lastSavedId = action.payload.id
      })
      .addCase(submitInteraction.rejected, (state) => {
        state.submitStatus = 'error'
      })
  },
})

export const { updateField, applyAiExtractedFields } = interactionsSlice.actions
export default interactionsSlice.reducer
