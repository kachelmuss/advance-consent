/**
 * Sicheres Pushen von Events in den GTM-dataLayer.
 */
export function pushDataLayer(event, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
