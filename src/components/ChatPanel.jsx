import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { sendMessage, pushUserMessage } from "../store/chatSlice";
import { loadInteractions } from "../store/interactionSlice";

export default function ChatPanel() {
  const dispatch = useDispatch();
  const { sessionId, messages, sending } = useSelector((s) => s.chat);
  const { selectedHcpId } = useSelector((s) => s.interactions);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    dispatch(pushUserMessage(input));
    const message = input;
    setInput("");
    await dispatch(sendMessage({ sessionId, message, hcpId: selectedHcpId }));
    // refresh the logged-interactions list in case the agent called log_interaction/edit_interaction
    dispatch(loadInteractions(selectedHcpId));
  };

  return (
    <div>
      <div className="chat-window" ref={scrollRef}>
        {messages.length === 0 && (
          <p style={{ color: "#98A2B3", fontSize: 13 }}>
            Try: "Log a visit with this HCP — discussed CardioMax, she was positive but wants
            updated efficacy data, left 2 samples." or "What should I bring up with her next time?"
          </p>
        )}
        {messages.map((m, idx) => (
          <div key={idx} className={`chat-bubble ${m.role}`}>
            {m.content}
            {m.tool_calls?.length > 0 && (
              <div>
                {m.tool_calls.map((tc) => (
                  <span className="tool-tag" key={tc}>
                    {tc}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
        {sending && <div className="chat-bubble assistant">Thinking…</div>}
      </div>
      <div className="chat-input-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Describe the interaction, or ask the agent something…"
        />
        <button className="btn-primary" onClick={handleSend} disabled={sending}>
          Send
        </button>
      </div>
    </div>
  );
}
