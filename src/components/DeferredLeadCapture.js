"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const LeadCaptureModal = dynamic(() => import("./LeadCaptureModal"), {
  ssr: false,
  loading: () => null,
});

/** Load the lead modal chunk only after the first paint settles. */
export default function DeferredLeadCapture() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let idleId = 0;
    const timer = window.setTimeout(() => setReady(true), 6000);
    if (window.requestIdleCallback) {
      idleId = window.requestIdleCallback(() => setReady(true), { timeout: 8000 });
    }
    return () => {
      window.clearTimeout(timer);
      if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
    };
  }, []);

  if (!ready) return null;
  return <LeadCaptureModal />;
}
