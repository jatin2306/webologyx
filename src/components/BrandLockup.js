import Link from "next/link";
import "./brand-lockup.css";

export default function BrandLockup({ className = "", variant = "dark", ...props }) {
  const isLight = variant === "light";
  const src = isLight
    ? "/images/logo-wordmark-light-320.png"
    : "/images/logo-wordmark-280.png";
  const srcSet = isLight
    ? "/images/logo-wordmark-light-320.png 320w, /images/logo-wordmark-light.png 640w"
    : "/images/logo-wordmark-280.png 280w, /images/logo-wordmark.png 560w";

  return (
    <Link
      href="/"
      className={`brand-lockup ${className}`.trim()}
      aria-label="Webologyx Technologies home"
      {...props}
    >
      <img
        src={src}
        srcSet={srcSet}
        sizes="(max-width: 640px) 180px, 280px"
        alt="Webologyx Technologies"
        width={280}
        height={48}
        className="brand-lockup-mark"
        decoding="async"
        fetchPriority="high"
        draggable="false"
      />
    </Link>
  );
}
