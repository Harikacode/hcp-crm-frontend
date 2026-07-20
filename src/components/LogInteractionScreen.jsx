import React, { useState } from "react";
import { useSelector } from "react-redux";
import StructuredForm from "./StructuredForm";
import ChatPanel from "./ChatPanel";

export default function LogInteractionScreen() {
  const [mode, setMode] = useState("form");
  const { list } = useSelector((state) => state.interactions);

  return (
    <div className="log-container">

      {/* Mode Selection */}
      <div className="mode-toggle">
        <button
          className={mode === "form" ? "active" : ""}
          onClick={() => setMode("form")}
        >
          📝 Structured Form
        </button>

        <button
          className={mode === "chat" ? "active" : ""}
          onClick={() => setMode("chat")}
        >
          🤖 Chat with AI Assistant
        </button>
      </div>


      {/* Form / Chat Section */}
      <div className="card">
        {mode === "form" ? (
          <StructuredForm />
        ) : (
          <ChatPanel />
        )}
      </div>


      {/* Logged Interactions */}
      <div className="hcp-list">
        <h3>
          Logged Interactions
        </h3>

        {list.length === 0 ? (
          <p className="empty-text">
            No interactions logged yet.
          </p>
        ) : (
          list.map((interaction) => (
            <div 
              className="interaction-item" 
              key={interaction.id}
            >

              <div className="meta">
                {interaction.date} ·{" "}
                {interaction.interaction_type} ·{" "}
                via {interaction.source}


                <span 
                  className={`badge ${
                    (interaction.sentiment || "neutral").toLowerCase()
                  }`}
                >
                  {interaction.sentiment || "Neutral"}
                </span>


                {interaction.compliance_flag &&
                  interaction.compliance_flag !== "None" && (
                    <span className="badge flag">
                      {interaction.compliance_flag}
                    </span>
                  )}
              </div>


              <div>
                {interaction.summary || interaction.raw_notes}
              </div>


              {interaction.products_discussed?.length > 0 && (
                <div className="products">
                  Products:{" "}
                  {interaction.products_discussed.join(", ")}
                </div>
              )}

            </div>
          ))
        )}

      </div>

    </div>
  );
}