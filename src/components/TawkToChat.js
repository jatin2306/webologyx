"use client";

import { useEffect } from "react";

const TAWK_SRC = "https://embed.tawk.to/6b145d990bc5053cf5d44719/1k93or8ar";

/**
 * Load Tawk only after the page is quiet — it is a major TBT / cookie source in Lighthouse.
 */
export default function TawkToChat() {
  useEffect(() => {
    let cancelled = false;
    let scriptEl = null;

    const load = () => {
      if (cancelled || document.getElementById("tawk-to-script")) return;
      window.Tawk_API = window.Tawk_API || {};
      window.Tawk_LoadStart = new Date();
      scriptEl = document.createElement("script");
      scriptEl.id = "tawk-to-script";
      scriptEl.async = true;
      scriptEl.src = TAWK_SRC;
      scriptEl.charset = "UTF-8";
      scriptEl.setAttribute("crossorigin", "*");
      scriptEl.onerror = () => {
        /* invalid widget id / blocked — avoid noisy uncaught failures */
      };
      document.body.appendChild(scriptEl);
    };

    const onInteract = () => {
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("keydown", onInteract);
      window.removeEventListener("scroll", onInteract);
      load();
    };

    window.addEventListener("pointerdown", onInteract, { once: true, passive: true });
    window.addEventListener("keydown", onInteract, { once: true });
    window.addEventListener("scroll", onInteract, { once: true, passive: true });

    const timer = window.setTimeout(load, 12000);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("keydown", onInteract);
      window.removeEventListener("scroll", onInteract);
    };
  }, []);

  return null;
}
