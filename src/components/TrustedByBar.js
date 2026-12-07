import "./trusted-by.css";

const trustedByLogos = [
  { name: "IDFC FIRST Bank", src: "/images/clients/idfc.svg" },
  { name: "American Express", src: "/images/clients/amex.svg" },
  { name: "Wasalt", src: "/images/clients/wasalt.png" },
  { name: "First Rewards", src: "/images/clients/first-rewards.svg" },
  { name: "Goldsky", src: "/images/clients/goldsky.png" },
  { name: "ShopWise", src: "/images/clients/shopwise.svg" },
  { name: "TR Capital", src: "/images/clients/tr-capital.png" },
  { name: "CareAdjustor", src: "/images/clients/careadjustor.svg" },
  { name: "Stillra", src: "/images/clients/stillra.png" },
  { name: "Plutheia", src: "/images/clients/plutheia.svg" },
  { name: "MyClinicDesk", src: "/images/clients/myclinicdesk.png" },
  { name: "Siderina", src: "/images/clients/siderina.svg" },
  { name: "AltuWell", src: "/images/clients/altuwell.svg" },
  { name: "Agarwal Estates", src: "/images/clients/agarwal-estates.svg" },
  { name: "Risk & Roses", src: "/images/clients/risk-and-roses.svg" },
  { name: "Propti", src: "/images/clients/propti.svg" },
];

function Logo({ logo, hidden }) {
  if (logo.src) {
    return (
      <img
        className="trusted-by-logo"
        src={logo.src}
        alt={hidden ? "" : `${logo.name} logo`}
        width={200}
        height={57}
        sizes="(max-width: 640px) 114px, 157px"
        loading="lazy"
        decoding="async"
      />
    );
  }

  return <span className="trusted-by-logo">{logo.name}</span>;
}

function LogoRow({ hidden = false }) {
  return (
    <ul className="trusted-by-row" aria-hidden={hidden || undefined}>
      {trustedByLogos.map((logo) => (
        <li key={logo.name} className="trusted-by-item">
          <Logo logo={logo} hidden={hidden} />
        </li>
      ))}
    </ul>
  );
}

export default function TrustedByBar() {
  return (
    <section className="trusted-by" aria-labelledby="trusted-by-title">
      <h2 id="trusted-by-title" className="trusted-by-heading">
        <span className="trusted-by-heading-text">
          <em>Trusted by</em> teams we&apos;ve built for
        </span>
      </h2>
      <div className="trusted-by-viewport">
        <div className="trusted-by-track">
          <LogoRow />
          <LogoRow hidden />
        </div>
      </div>
    </section>
  );
}
