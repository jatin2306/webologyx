"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PortfolioRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/work");
  }, [router]);

  return (
    <section className="privacy-page">
      <div className="site-wrap">
        <div className="privacy-page-inner">
          <h1>Portfolio Has Moved</h1>
          <p>
            Our projects now live at <Link href="/work">/work</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
