export const DEFAULT_STORAGE_KEY = "ad_consent";
export const OPEN_CONSENT_EVENT = "ad:open-consent";
export const CONSENT_UPDATED_EVENT = "ad:consent-updated";

const DAY = 1000 * 60 * 60 * 24;
export const MAX_AGE_FULL = DAY * 183; // ~6 Monate
export const MAX_AGE_PARTIAL = DAY * 5; // 5 Tage

export function isConsentStillValid(c) {
  if (typeof c?.ts !== "number") return false;
  const maxAge = c.statistics && c.marketing ? MAX_AGE_FULL : MAX_AGE_PARTIAL;
  return Date.now() - c.ts < maxAge;
}

export function readStoredConsent(storageKey = DEFAULT_STORAGE_KEY) {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getMarketingConsent(storageKey = DEFAULT_STORAGE_KEY) {
  const c = readStoredConsent(storageKey);
  return Boolean(c?.marketing);
}

export function getStatisticsConsent(storageKey = DEFAULT_STORAGE_KEY) {
  const c = readStoredConsent(storageKey);
  return Boolean(c?.statistics);
}

export function openConsentBanner() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT));
}

/**
 * Inline-Script-String für das Root-Layout.
 * MUSS vor dem GTM-Script im <body> stehen.
 */
export function getConsentDefaultScript(storageKey = DEFAULT_STORAGE_KEY) {
  const key = JSON.stringify(storageKey);
  return `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent','default',{
  ad_storage:'denied',
  ad_user_data:'denied',
  ad_personalization:'denied',
  analytics_storage:'denied',
  functionality_storage:'granted',
  security_storage:'granted',
  wait_for_update:500
});
try {
  var raw = localStorage.getItem(${key});
  if (raw) {
    var c = JSON.parse(raw);
    var day = 86400000;
    var maxAge = (c.statistics && c.marketing) ? day*183 : day*5;
    if (typeof c.ts === 'number' && (Date.now() - c.ts) < maxAge) {
      gtag('consent','update',{
        ad_storage: c.marketing ? 'granted' : 'denied',
        ad_user_data: c.marketing ? 'granted' : 'denied',
        ad_personalization: c.marketing ? 'granted' : 'denied',
        analytics_storage: c.statistics ? 'granted' : 'denied'
      });
      window.dataLayer.push({
        event:'consent_status',
        consent_state: (c.statistics || c.marketing) ? 'granted' : 'denied',
        statistics: !!c.statistics,
        marketing: !!c.marketing
      });
    }
  }
} catch(e){}
`.trim();
}
