import Link from "next/link";
import "./brand-lockup.css";

export default function BrandLockup({ className = "", variant = "dark", ...props }) {
  const src =
    variant === "light"
      ? "/images/logo-wordmark-light.png"
      : "/images/logo-wordmark.png";

  return (
    <Link
      href="/"
      className={`brand-lockup ${className}`.trim()}
      aria-label="Webologyx Technologies home"
      {...props}
    >
      <img
        src={src}
        alt="Webologyx Technologies"
        width={280}
        height={48}
        sizes="(max-width: 640px) 180px, 280px"
        className="brand-lockup-mark"
        decoding="async"
        fetchPriority="high"
        draggable="false"
      />
    </Link>
  );
}
