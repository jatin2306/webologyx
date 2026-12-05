"use client";

import { useEffect } from "react";

const LOCK_URL = "/deploy-lock.txt";
const MAINTENANCE_URL = "/maintenance.html";
const POLL_MS = 5000;

function bust(url) {
  return `${url}${url.includes("?") ? "&" : "?"}_=${Date.now()}`;
}

/**
 * If a deploy starts while the visitor already has the site open,
 * jump them to the waiting screen automatically.
 */
export default function DeployWatch() {
  useEffect(() => {
    let cancelled = false;
    let timer;

    async function check() {
      if (cancelled) return;
      try {
        const res = await fetch(bust(LOCK_URL), {
          cache: "no-store",
          headers: { "Cache-Control": "no-cache" },
        });
        if (!cancelled && res.ok) {
          window.location.replace(bust(MAINTENANCE_URL));
          return;
        }
      } catch {
        /* offline / mid-deploy blip — keep polling */
      }
      if (!cancelled) {
        timer = window.setTimeout(check, POLL_MS);
      }
    }

    timer = window.setTimeout(check, POLL_MS);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
