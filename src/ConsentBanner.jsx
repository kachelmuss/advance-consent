"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, Check } from "lucide-react";
import { pushDataLayer } from "./gtm.js";
import {
  DEFAULT_STORAGE_KEY,
  OPEN_CONSENT_EVENT,
  CONSENT_UPDATED_EVENT,
  isConsentStillValid,
} from "./consent.js";

const DEFAULT_SUPPRESSED = ["datenschutz", "impressum", "agb"];

function applyConsent(choice) {
  window.gtag?.("consent", "update", {
    ad_storage: choice.marketing ? "granted" : "denied",
    ad_user_data: choice.marketing ? "granted" : "denied",
    ad_personalization: choice.marketing ? "granted" : "denied",
    analytics_storage: choice.statistics ? "granted" : "denied",
  });

  pushDataLayer("consent_status", {
    consent_state: choice.statistics || choice.marketing ? "granted" : "denied",
    statistics: choice.statistics,
    marketing: choice.marketing,
  });

  window.dispatchEvent(new CustomEvent(CONSENT_UPDATED_EVENT, { detail: choice }));
}

/** Pathname ohne next/navigation, damit App Router und Pages Router funktionieren. */
function useLocationPathname() {
  const [pathname, setPathname] = useState("");

  useEffect(() => {
    const sync = () => setPathname(window.location.pathname || "");
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  return pathname;
}

/**
 * Consent-Banner mit Google Consent Mode v2.
 *
 * Props:
 * - storageKey: localStorage-Key (default: ad_consent)
 * - privacyHref: Link zur Datenschutzerklärung
 * - imprintHref: optional, Link zum Impressum (muss trotz Overlay jederzeit erreichbar sein)
 * - suppressedKeywords: Pfad-Keywords, auf denen der Banner ausgeblendet wird
 * - pathname: optional, z. B. aus next/router (Pages Router) oder next/navigation
 * - className: optional zusätzliche Klasse am Dialog-Card
 * - anrede: "sie" (Standard) oder "du"
 */
export function ConsentBanner({
  storageKey = DEFAULT_STORAGE_KEY,
  privacyHref = "/datenschutz",
  imprintHref,
  suppressedKeywords = DEFAULT_SUPPRESSED,
  pathname: pathnameProp,
  className = "",
  anrede = "sie",
}) {
  const [visible, setVisible] = useState(false);
  const [forcedOpen, setForcedOpen] = useState(false);
  const [statistics, setStatistics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const locationPathname = useLocationPathname();
  const pathname = pathnameProp || locationPathname;

  const suppressed = suppressedKeywords.some((k) => pathname.includes(k));
  const show = visible && (!suppressed || forcedOpen);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const c = JSON.parse(raw);
          setStatistics(!!c.statistics);
          setMarketing(!!c.marketing);
          if (isConsentStillValid(c)) return;
        }
        setVisible(true);
      } catch {
        setVisible(true);
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [storageKey]);

  useEffect(() => {
    const open = () => {
      setForcedOpen(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  useEffect(() => {
    if (!show) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [show]);

  function save(choice) {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ ...choice, ts: Date.now() }));
    } catch {
      // localStorage nicht verfügbar
    }
    applyConsent(choice);
    setForcedOpen(false);
    setVisible(false);
  }

  if (!show) return null;

  return (
    <div
      className="ad-consent-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ad-consent-title"
    >
      <div className={`ad-consent-banner ${className}`.trim()}>
        <div className="ad-consent-banner__header">
          <ShieldCheck className="ad-consent-banner__icon" aria-hidden />
          <h2 id="ad-consent-title" className="ad-consent-banner__title">
            Datenschutz-Einstellungen
          </h2>
        </div>

        <p className="ad-consent-banner__text">
          Einige Cookies sind für den Betrieb dieser Website notwendig. Zusätzlich möchten wir
          mit Statistik- und Marketing-Cookies verstehen, wie unsere Seite genutzt wird, und{" "}
          {anrede === "du"
            ? "dir passende Inhalte zeigen. Du entscheidest, was du zulässt."
            : "Ihnen passende Inhalte zeigen. Sie entscheiden, was Sie zulassen."}{" "}
          Mehr dazu in unserer{" "}
          <Link href={privacyHref} className="ad-consent-banner__link">
            Datenschutzerklärung
          </Link>
          {imprintHref && (
            <>
              {" "}und im{" "}
              <Link href={imprintHref} className="ad-consent-banner__link">
                Impressum
              </Link>
            </>
          )}
          .
        </p>

        <div className="ad-consent-banner__cats">
          <Category label="Funktionale Cookies" checked disabled />
          <Category
            label="Statistik"
            checked={statistics}
            onChange={() => setStatistics((v) => !v)}
          />
          <Category
            label="Marketing"
            checked={marketing}
            onChange={() => setMarketing((v) => !v)}
          />
        </div>

        <div className="ad-consent-banner__actions">
          <button
            type="button"
            className="ad-consent-banner__btn ad-consent-banner__btn--primary"
            onClick={() => {
              setStatistics(true);
              setMarketing(true);
              save({ statistics: true, marketing: true });
            }}
          >
            Alle akzeptieren
          </button>
          <button
            type="button"
            className="ad-consent-banner__btn ad-consent-banner__btn--ghost"
            onClick={() => save({ statistics, marketing })}
          >
            Auswahl bestätigen
          </button>
        </div>
      </div>
    </div>
  );
}

function Category({ label, checked, disabled, onChange }) {
  const classes = [
    "ad-consent-banner__cat",
    checked ? "is-checked" : "",
    disabled ? "is-disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      onClick={onChange}
      disabled={disabled}
      aria-pressed={checked}
      className={classes}
    >
      <span className="ad-consent-banner__check" aria-hidden="true">
        {checked && <Check className="ad-consent-banner__check-icon" strokeWidth={3} />}
      </span>
      <span className="ad-consent-banner__label">{label}</span>
    </button>
  );
}

export default ConsentBanner;
