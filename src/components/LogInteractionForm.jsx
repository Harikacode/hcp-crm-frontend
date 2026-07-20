import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { updateField, submitInteraction } from '../store/interactionsSlice'

export default function LogInteractionForm() {
  const dispatch = useDispatch()
  const form = useSelector((s) => s.interactions.form)
  const suggestions = useSelector((s) => s.interactions.aiSuggestedFollowups)
  const submitStatus = useSelector((s) => s.interactions.submitStatus)

  const set = (field) => (e) => dispatch(updateField({ field, value: e.target.value }))

  const applySuggestion = (text) => {
    dispatch(updateField({
      field: 'follow_up_actions',
      value: form.follow_up_actions ? `${form.follow_up_actions}\n${text}` : text,
    }))
  }

  return (
    <div className="card">
      <h2>Log HCP Interaction</h2>

      <div className="row">
        <div className="field">
          <label>HCP Name</label>
          <input value={form.hcp_name} onChange={set('hcp_name')} placeholder="Search or select HCP..." />
        </div>
        <div className="field">
          <label>Interaction Type</label>
          <select value={form.interaction_type} onChange={set('interaction_type')}>
            <option>Meeting</option>
            <option>Call</option>
            <option>Email</option>
            <option>Conference</option>
          </select>
        </div>
      </div>

      <div className="row">
        <div className="field">
          <label>Date</label>
          <input type="date" value={form.date} onChange={set('date')} />
        </div>
        <div className="field">
          <label>Time</label>
          <input type="time" value={form.time} onChange={set('time')} />
        </div>
      </div>

      <div className="field">
        <label>Attendees</label>
        <input value={form.attendees} onChange={set('attendees')} placeholder="Enter names or search..." />
      </div>

      <div className="field">
        <label>Topics Discussed</label>
        <textarea rows={3} value={form.topics_discussed} onChange={set('topics_discussed')} placeholder="Enter key discussion points..." />
      </div>

      <div className="field">
        <label>Materials Shared</label>
        <div className="chip-list">
          {form.materials_shared.map((m, i) => <span key={i} className="chip">{m}</span>)}
          {form.materials_shared.length === 0 && <span style={{ fontSize: 12, color: '#8a8f98' }}>No materials added</span>}
        </div>
      </div>

      <div className="field">
        <label>Samples Distributed</label>
        <div className="chip-list">
          {form.samples_distributed.map((s, i) => <span key={i} className="chip">{s}</span>)}
          {form.samples_distributed.length === 0 && <span style={{ fontSize: 12, color: '#8a8f98' }}>No samples added</span>}
        </div>
      </div>

      <div className="field">
        <label>Observed/Inferred HCP Sentiment</label>
        <div className="sentiment-options">
          {['positive', 'neutral', 'negative'].map((s) => (
            <label key={s}>
              <input type="radio" name="sentiment" value={s} checked={form.sentiment === s} onChange={set('sentiment')} />
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </label>
          ))}
        </div>
      </div>

      <div className="field">
        <label>Outcomes</label>
        <textarea rows={2} value={form.outcomes} onChange={set('outcomes')} placeholder="Key outcomes or agreements..." />
      </div>

      <div className="field">
        <label>Follow-up Actions</label>
        <textarea rows={2} value={form.follow_up_actions} onChange={set('follow_up_actions')} placeholder="Enter next steps or tasks..." />
        {suggestions.length > 0 && (
          <div className="suggestions">
            <div style={{ fontWeight: 600, marginBottom: 4 }}>AI Suggested Follow-ups:</div>
            <ul style={{ paddingLeft: 18, margin: 0 }}>
              {suggestions.map((s, i) => (
                <li key={i} onClick={() => applySuggestion(s)}>+ {s}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <button className="submit-btn" onClick={() => dispatch(submitInteraction(form))}>
        {submitStatus === 'saving' ? 'Saving...' : 'Save Interaction'}
      </button>
    </div>
  )
}
