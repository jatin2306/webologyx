"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import {
  CONSENT_EVENT,
  readConsent,
  writeConsent,
} from "../lib/cookieConsent";
import "./cookie-consent.css";

export default function CookieConsent() {
  const titleId = useId();
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState(null);
  const [preferences, setPreferences] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  const visible = ready && (!consent || preferences);

  useEffect(() => {
    const current = readConsent();
    setConsent(current);
    setAnalytics(Boolean(current?.analytics));
    setReady(true);

    const open = () => {
      const latest = readConsent();
      setAnalytics(Boolean(latest?.analytics));
      setPreferences(true);
    };

    window.addEventListener(CONSENT_EVENT, open);
    return () => window.removeEventListener(CONSENT_EVENT, open);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("cookie-consent-open", visible);
    return () => document.documentElement.classList.remove("cookie-consent-open");
  }, [visible]);

  if (!visible) return null;

  function acceptAll() {
    setConsent(writeConsent({ analytics: true }));
    setAnalytics(true);
    setPreferences(false);
  }

  function rejectOptional() {
    setConsent(writeConsent({ analytics: false }));
    setAnalytics(false);
    setPreferences(false);
  }

  function savePreferences() {
    setConsent(writeConsent({ analytics }));
    setPreferences(false);
  }

  return (
    <div className="cookie-consent" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <div className="cookie-consent-backdrop" aria-hidden="true" />
      <div className="cookie-consent-bar">
        <div className="cookie-consent-inner">
          <div className="cookie-consent-copy">
            <p id={titleId} className="cookie-consent-title">
              We value your privacy
            </p>
            <p>
              We use essential cookies to remember your choice. Optional analytics
              cookies help us improve the site and run only if you allow them.{" "}
              <Link href="/privacy-policy">Privacy policy</Link>
            </p>
          </div>

          {preferences ? (
            <fieldset className="cookie-consent-options">
              <legend className="sr-only">Cookie categories</legend>
              <label className="cookie-consent-option">
                <input type="checkbox" checked disabled readOnly />
                <span>
                  <strong>Essential</strong>
                  <small>Required to store your cookie preference.</small>
                </span>
              </label>
              <label className="cookie-consent-option">
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(event) => setAnalytics(event.target.checked)}
                />
                <span>
                  <strong>Analytics</strong>
                  <small>Helps us understand which pages are useful.</small>
                </span>
              </label>
            </fieldset>
          ) : null}

          <div className="cookie-consent-actions">
            {preferences ? (
              <>
                <button
                  type="button"
                  className="cookie-consent-ghost"
                  onClick={() => setPreferences(false)}
                >
                  Back
                </button>
                <button type="button" className="cookie-consent-accept" onClick={savePreferences}>
                  Save preferences
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="cookie-consent-text"
                  onClick={() => setPreferences(true)}
                >
                  Manage
                </button>
                <button type="button" className="cookie-consent-ghost" onClick={rejectOptional}>
                  Reject optional
                </button>
                <button type="button" className="cookie-consent-accept" onClick={acceptAll}>
                  Accept all
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
