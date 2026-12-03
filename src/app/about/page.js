"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AboutRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/about-us");
  }, [router]);

  return (
    <section className="privacy-page">
      <div className="site-wrap">
        <div className="privacy-page-inner">
          <h1>About Us Has Moved</h1>
          <p>
            This page now lives at <Link href="/about-us">/about-us</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
