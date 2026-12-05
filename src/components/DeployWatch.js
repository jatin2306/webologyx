"use client";

import { useEffect } from "react";

const LOCK_URL = "/deploy-lock.txt";
const PROBE_URL = "/__wx_deploy_check";
const MAINTENANCE_URL = "/maintenance.html";
const POLL_MS = 2000;
const MARKER = "data-webologyx-maintenance";

function bust(url) {
  return `${url}${url.includes("?") ? "&" : "?"}_=${Date.now()}`;
}

async function isMaintenanceLive() {
  // 1) Explicit lock uploaded at the start of deploy.
  try {
    const lock = await fetch(bust(LOCK_URL), {
      cache: "no-store",
      headers: { "Cache-Control": "no-cache", Pragma: "no-cache" },
    });
    if (lock.ok) {
      const body = await lock.text();
      if (/deploying/i.test(body)) return true;
    }
  } catch {
    /* keep trying other signals */
  }

  // 2) Maintenance .htaccess rewrites unknown paths to the waiting page.
  //    A normal 404 here means the live site is still up.
  try {
    const probe = await fetch(bust(PROBE_URL), {
      cache: "no-store",
      headers: { "Cache-Control": "no-cache", Pragma: "no-cache" },
    });
    if (!probe.ok) return false;
    if (probe.headers.get("X-Webologyx-Maintenance") === "1") return true;
    const html = await probe.text();
    if (html.includes(MARKER) || html.includes("Update in progress")) return true;
  } catch {
    /* offline / mid-swap blip */
  }

  return false;
}

/**
 * If a deploy starts while the visitor already has the site open,
 * jump them to the waiting screen automatically (no manual refresh).
 */
export default function DeployWatch() {
  useEffect(() => {
    let cancelled = false;
    let timer;
    let inFlight = false;

    async function check() {
      if (cancelled || inFlight) return;
      inFlight = true;
      try {
        if (await isMaintenanceLive()) {
          if (!cancelled) {
            window.location.replace(bust(MAINTENANCE_URL));
          }
          return;
        }
      } finally {
        inFlight = false;
      }
      if (!cancelled) {
        timer = window.setTimeout(check, POLL_MS);
      }
    }

    function scheduleSoon() {
      window.clearTimeout(timer);
      timer = window.setTimeout(check, 0);
    }

    function onVisibility() {
      if (document.visibilityState === "visible") scheduleSoon();
    }

    // Immediate first check, then every 2s. Also re-check on tab focus.
    scheduleSoon();
    window.addEventListener("focus", scheduleSoon);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("focus", scheduleSoon);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return null;
}
