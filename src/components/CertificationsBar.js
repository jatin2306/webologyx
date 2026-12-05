import "./certifications-bar.css";

const certifications = [
  {
    id: "iso",
    title: "Certified by the International Organisation for Standardisation",
    detail: "ISO 9001:2015",
    image: "/images/certs/iso-badge.jpg",
    alt: "ISO 9001:2015 quality management certification badge",
  },
  {
    id: "topdevelopers",
    title: "Categorised under the Top Web Development agencies",
    detail: "Top PWA Developers",
    image: "/images/certs/topdevelopers-badge.jpg",
    alt: "TopDevelopers Top PWA Developers recognition badge",
  },
  {
    id: "appfutura",
    title: "Certified Mobile App Development Company",
    detail: "AppFutura Certified",
    image: "/images/certs/appfutura-badge.jpg",
    alt: "AppFutura certified mobile app developer badge",
  },
];

export default function CertificationsBar() {
  return (
    <section className="certs-bar" aria-label="Certifications and recognitions">
      <div className="certs-bar-shell">
        <header className="certs-bar-head">
          <p className="certs-bar-pill">Recognition</p>
          <h2>Certified quality, trusted delivery</h2>
        </header>

        <ul className="certs-bar-list">
          {certifications.map((cert) => (
            <li key={cert.id} className="certs-bar-card">
              <div className="certs-bar-media">
                <img
                  src={cert.image}
                  alt={cert.alt}
                  width={480}
                  height={480}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="certs-bar-copy">
                <p>{cert.title}</p>
                <span>{cert.detail}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
