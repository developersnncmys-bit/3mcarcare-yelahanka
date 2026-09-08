import { FiCheck, FiArrowRight } from "react-icons/fi";
import BookNowButton from "./BookNowButton";
import "./Packages.css";

const packages = [
  {
    name: "Essential Care",
    blurb: "A practical option for regular vehicle maintenance.",
    features: [
      "Exterior Care",
      "Interior Cleaning",
      "Basic Detailing",
      "Vehicle Inspection",
    ],
    featured: false,
  },
  {
    name: "Premium Care",
    blurb: "A complete option for owners looking for enhanced appearance and protection.",
    features: [
      "Exterior Cleaning",
      "Interior Cleaning",
      "Paint Care",
      "Premium Protection Options",
    ],
    featured: true,
  },
  {
    name: "Complete Car Care",
    blurb: "A comprehensive solution combining protection, maintenance and styling.",
    features: [
      "Complete Detailing",
      "Paint Protection Options",
      "Interior Care",
      "Exterior Protection",
      "Styling Consultation",
    ],
    featured: false,
  },
];

export default function Packages() {
  return (
    <section className="packages" id="packages">
      <div className="packages-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> CAR CARE PACKAGES{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">Choose the Right Car Care Package</h2>
          <p className="section-subtitle">
            Not sure which services your vehicle needs? Choose a package based on your car's current condition and your protection requirements.
          </p>
        </header>

        <div className="package-grid">
          {packages.map((p) => (
            <article
              key={p.name}
              className={`package-card ${p.featured ? "featured" : ""}`}
            >
              {p.featured && <span className="package-badge">MOST POPULAR</span>}
              <h3 className="package-name">{p.name}</h3>
              <p className="package-blurb">{p.blurb}</p>
              <ul className="package-features">
                {p.features.map((f) => (
                  <li key={f}>
                    <FiCheck className="package-check" />
                    {f}
                  </li>
                ))}
              </ul>
              <BookNowButton className="package-cta">
                ENQUIRE NOW <FiArrowRight />
              </BookNowButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
