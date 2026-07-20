import axios from "axios";

const client = axios.create({ baseURL: "/api" });

export const fetchHcps = () => client.get("/hcps").then(r => r.data);

export const fetchInteractions = (hcpId) =>
  client.get("/interactions", { params: hcpId ? { hcp_id: hcpId } : {} }).then(r => r.data);

export const createInteractionStructured = (payload) =>
  client.post("/interactions", payload).then(r => r.data);

export const updateInteractionStructured = (id, payload) =>
  client.put(`/interactions/${id}`, payload).then(r => r.data);

export const sendChatMessage = (sessionId, message, hcpId) =>
  client.post("/chat", { session_id: sessionId, message, hcp_id: hcpId }).then(r => r.data);

export default client;
