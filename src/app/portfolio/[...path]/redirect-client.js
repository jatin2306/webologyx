"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

export default function PortfolioPathRedirect() {
  const router = useRouter();
  const params = useParams();
  const parts = Array.isArray(params.path) ? params.path : [];
  const target = parts.length ? `/work/${parts.join("/")}` : "/work";

  useEffect(() => {
    router.replace(target);
  }, [router, target]);

  return (
    <section className="privacy-page">
      <div className="site-wrap">
        <div className="privacy-page-inner">
          <h1>Portfolio Has Moved</h1>
          <p>
            This page now lives at <Link href={target}>{target}</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
