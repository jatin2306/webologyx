"use client";

import { useLayoutEffect } from "react";

/** Instantly positions the viewport on a homepage section after SSR HTML loads. */
export default function ScrollToSection({ sectionId }) {
  useLayoutEffect(() => {
    if (!sectionId) return;

    const scroll = () => {
      const el = document.getElementById(sectionId);
      if (!el) return false;
      el.scrollIntoView({ behavior: "auto", block: "start" });
      return true;
    };

    if (scroll()) return undefined;

    const timer = window.setTimeout(scroll, 50);
    return () => window.clearTimeout(timer);
  }, [sectionId]);

  return null;
}
