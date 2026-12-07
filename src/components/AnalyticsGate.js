"use client";

import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import { CONSENT_CHANGE, readConsent } from "../lib/cookieConsent";

/** Only load Vercel Analytics on Vercel hosts to avoid console errors on Hostinger. */
function isVercelHost() {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  return host.includes("vercel.app") || Boolean(window.va);
}

export default function AnalyticsGate() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!isVercelHost()) return undefined;
    const sync = () => setEnabled(Boolean(readConsent()?.analytics));
    sync();
    window.addEventListener(CONSENT_CHANGE, sync);
    return () => window.removeEventListener(CONSENT_CHANGE, sync);
  }, []);

  if (!enabled) return null;
  return <Analytics />;
}
