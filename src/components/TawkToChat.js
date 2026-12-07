"use client";

import { useEffect } from "react";

/**
 * Set NEXT_PUBLIC_TAWK_PROPERTY_ID and NEXT_PUBLIC_TAWK_WIDGET_ID in env
 * (e.g. from https://dashboard.tawk.to). Leave unset to disable chat and
 * avoid console noise from an invalid widget URL.
 */
const PROPERTY_ID = process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID || "";
const WIDGET_ID = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID || "";

export default function TawkToChat() {
  useEffect(() => {
    if (!PROPERTY_ID || !WIDGET_ID) return undefined;

    let cancelled = false;

    const load = () => {
      if (cancelled || document.getElementById("tawk-to-script")) return;
      window.Tawk_API = window.Tawk_API || {};
      window.Tawk_LoadStart = new Date();
      const scriptEl = document.createElement("script");
      scriptEl.id = "tawk-to-script";
      scriptEl.async = true;
      scriptEl.src = `https://embed.tawk.to/${PROPERTY_ID}/${WIDGET_ID}`;
      scriptEl.charset = "UTF-8";
      scriptEl.setAttribute("crossorigin", "*");
      scriptEl.onerror = () => {};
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
