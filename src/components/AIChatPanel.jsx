import React, { useState, useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { sendChatMessage } from '../store/interactionsSlice'

export default function AIChatPanel() {
  const dispatch = useDispatch()
  const messages = useSelector((s) => s.interactions.chatMessages)
  const loading = useSelector((s) => s.interactions.chatLoading)
  const [input, setInput] = useState('')
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = () => {
    if (!input.trim() || loading) return
    dispatch(sendChatMessage(input.trim()))
    setInput('')
  }

  return (
    <div className="card chat-panel">
      <h2>🤖 AI Assistant</h2>
      <div style={{ fontSize: 12, color: '#8a8f98', marginTop: -10, marginBottom: 10 }}>
        Log interaction via chat
      </div>
      <div className="chat-messages">
        {messages.length === 0 && (
          <div style={{ fontSize: 13, color: '#8a8f98' }}>
            Log interaction details here (e.g., "Met Dr. Smith, discussed Product X efficacy,
            positive sentiment, shared brochure") or ask for help.
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`chat-bubble ${m.role}`}>
            {m.text}
            {m.tools && m.tools.length > 0 && (
              <div>
                {m.tools.map((t, j) => <span key={j} className="tool-tag">{t}</span>)}
              </div>
            )}
          </div>
        ))}
        {loading && <div className="chat-bubble assistant">Thinking…</div>}
        <div ref={endRef} />
      </div>
      <div className="chat-input-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Describe interaction..."
        />
        <button onClick={send} disabled={loading}>Log</button>
      </div>
    </div>
  )
}
