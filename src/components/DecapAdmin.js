"use client";

import { useMemo } from "react";

export default function DecapAdmin() {
  const src = useMemo(() => {
    if (typeof window === "undefined") return "/admin/cms.html";
    const local =
      new URLSearchParams(window.location.search).get("local") === "1";
    return local ? "/admin/cms.html?local=1" : "/admin/cms.html";
  }, []);

  return (
    <iframe
      title="Webologyx Blog Admin"
      src={src}
      className="wx-admin-frame"
      allow="clipboard-write"
    />
  );
}
