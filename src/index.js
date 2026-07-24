export { ConsentBanner } from "./ConsentBanner.jsx";
export { RenewButton } from "./RenewButton.jsx";
export { pushDataLayer } from "./gtm.js";
export {
  DEFAULT_STORAGE_KEY,
  OPEN_CONSENT_EVENT,
  CONSENT_UPDATED_EVENT,
  MAX_AGE_FULL,
  MAX_AGE_PARTIAL,
  isConsentStillValid,
  readStoredConsent,
  getMarketingConsent,
  getStatisticsConsent,
  openConsentBanner,
  getConsentDefaultScript,
} from "./consent.js";
