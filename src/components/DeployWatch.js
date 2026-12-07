"use client";

import { useEffect } from "react";

const LOCK_URL = "/deploy-lock.txt";
const MAINTENANCE_URL = "/maintenance.html";
const POLL_MS = 15000;
const CONFIRM_HITS = 2;
const START_DELAY_MS = 20000;

function bust(url) {
  return `${url}${url.includes("?") ? "&" : "?"}_=${Date.now()}`;
}

function isProductionHost() {
  const host = window.location.hostname;
  return host === "www.webologyx.com" || host === "webologyx.com";
}

async function lockIsActive() {
  try {
    const res = await fetch(bust(LOCK_URL), {
      cache: "no-store",
      headers: { "Cache-Control": "no-cache", Pragma: "no-cache" },
    });
    // Missing lock (404) or server error → not deploying.
    if (!res.ok) return false;
    const body = await res.text();
    return /^\s*deploying\b/i.test(body);
  } catch {
    return false;
  }
}

/**
 * If a deploy starts while the visitor already has the site open,
 * jump them to the waiting screen once the deploy lock is confirmed.
 */
export default function DeployWatch() {
  useEffect(() => {
    if (window.location.pathname.endsWith("/maintenance.html")) return;
    // Avoid noisy failed routes / 500s during local Next export-dev.
    if (!isProductionHost()) return;

    let cancelled = false;
    let timer;
    let inFlight = false;
    let hits = 0;
    let redirected = false;

    async function check() {
      if (cancelled || inFlight || redirected) return;
      if (document.visibilityState === "hidden") {
        timer = window.setTimeout(check, POLL_MS);
        return;
      }
      inFlight = true;
      try {
        if (await lockIsActive()) {
          hits += 1;
          if (hits >= CONFIRM_HITS) {
            redirected = true;
            window.location.replace(MAINTENANCE_URL);
            return;
          }
        } else {
          hits = 0;
        }
      } finally {
        inFlight = false;
      }
      if (!cancelled && !redirected) {
        timer = window.setTimeout(check, POLL_MS);
      }
    }

    timer = window.setTimeout(check, START_DELAY_MS);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
