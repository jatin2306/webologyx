import "./trusted-by.css";

const trustedByLogos = [
  { name: "IDFC FIRST Bank", src: "/images/clients/idfc.svg" },
  { name: "American Express", src: "/images/clients/amex.svg" },
  { name: "Wasalt", src: "/images/clients/wasalt.png" },
  { name: "Goldsky", src: "/images/clients/goldsky.png" },
  { name: "TR Capital", src: "/images/clients/tr-capital.png" },
  { name: "Stillra", src: "/images/clients/stillra.png" },
  { name: "MyClinicDesk", src: "/images/clients/myclinicdesk.png" },
  { name: "AltuWell", src: "/images/clients/altuwell.svg" },
];

function Logo({ logo, hidden }) {
  if (logo.src) {
    return <img className="trusted-by-logo" src={logo.src} alt={hidden ? "" : logo.name} />;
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
    <section className="trusted-by" aria-label="Trusted by">
      <div className="trusted-by-viewport">
        <div className="trusted-by-track">
          <LogoRow />
          <LogoRow hidden />
        </div>
      </div>
    </section>
  );
}
