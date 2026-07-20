import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { submitStructuredInteraction } from "../store/interactionSlice";

const TYPES = [
  "In-person Visit",
  "Call",
  "Email",
  "Conference",
  "Sample Drop",
];

const HCPS = [
  { id: 1, name: "Dr. Rao" },
  { id: 2, name: "Dr. Priya Kumar" },
  { id: 3, name: "Dr. John Smith" },
];

export default function StructuredForm() {
  const dispatch = useDispatch();

  const { lastResult, status } = useSelector(
    (state) => state.interactions
  );

  const [form, setForm] = useState({
    hcp_id: "",
    interaction_type: "In-person Visit",
    channel: "",
    raw_notes: "",
  });

  const update = (field) => (e) => {
    setForm({
      ...form,
      [field]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.hcp_id || !form.raw_notes.trim()) {
      alert("Please select Healthcare Professional and enter notes");
      return;
    }

    dispatch(
      submitStructuredInteraction({
        hcp_id: form.hcp_id,
        interaction_type: form.interaction_type,
        channel: form.channel,
        raw_notes: form.raw_notes,
        source: "form",
      })
    );
  };

  return (
    <form onSubmit={handleSubmit}>

      {/* Healthcare Professional - Single Dropdown */}
      <div className="field">
        <label>Healthcare Professional</label>

        <select
          value={form.hcp_id}
          onChange={update("hcp_id")}
        >
          <option value="">
            Select Healthcare Professional
          </option>

          {HCPS.map((hcp) => (
            <option key={hcp.id} value={hcp.id}>
              {hcp.name}
            </option>
          ))}
        </select>
      </div>


      <div className="row">

        <div className="field">
          <label>Interaction Type</label>

          <select
            value={form.interaction_type}
            onChange={update("interaction_type")}
          >
            {TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>


        <div className="field">
          <label>Channel (optional)</label>

          <input
            type="text"
            placeholder="e.g. Clinic visit, Zoom"
            value={form.channel}
            onChange={update("channel")}
          />
        </div>

      </div>


      <div className="field">
        <label>
          Notes — describe the interaction
        </label>

        <textarea
          placeholder="e.g. Met Dr. Rao at clinic. Discussed product details and concerns."
          value={form.raw_notes}
          onChange={update("raw_notes")}
          rows="5"
        />

        <p className="helper-text">
          The AI agent will summarize this, extract products,
          sentiment, and compliance concerns automatically.
        </p>
      </div>


      <button
        className="btn-primary"
        type="submit"
        disabled={status === "loading"}
      >
        {status === "loading"
          ? "Logging via AI agent..."
          : "Log Interaction"}
      </button>


      {lastResult && (
        <div className="result-box">

          <h4>Logged Successfully ✅</h4>

          <p>
            Sentiment:
            <strong> {lastResult.sentiment}</strong>
          </p>

          <p>
            Compliance:
            <strong> {lastResult.compliance_flag}</strong>
          </p>

          <p>
            Summary:
            {lastResult.summary}
          </p>

        </div>
      )}

    </form>
  );
}