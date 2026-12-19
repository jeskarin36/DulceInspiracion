import { API_URL } from "./api/config";

export function getVisitorId() {
  let visitorId = localStorage.getItem("dulce_inspiracion_visitor");
  if (!visitorId) {
    visitorId = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    localStorage.setItem("dulce_inspiracion_visitor", visitorId);
  }
  return visitorId;
}

export function trackVisit() {
  return fetch(`${API_URL}/analytics/visit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ visitorId: getVisitorId() }),
    keepalive: true,
  }).catch(() => undefined);
}

export function trackWhatsApp() {
  return fetch(`${API_URL}/analytics/whatsapp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ visitorId: getVisitorId() }),
    keepalive: true,
  }).catch(() => undefined);
}
