"use client";

import { openConsentBanner } from "./consent.js";

/** Öffnet den Consent-Banner erneut (z. B. für Google Maps). */
export function RenewButton({ label = "Google Maps anzeigen", className = "" }) {
  return (
    <button
      type="button"
      onClick={openConsentBanner}
      className={className || "ad-consent-renew"}
    >
      {label}
    </button>
  );
}

export default RenewButton;
