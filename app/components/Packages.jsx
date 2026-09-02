import { FiCheck, FiArrowRight } from "react-icons/fi";
import BookNowButton from "./BookNowButton";
import "./Packages.css";

const packages = [
  {
    name: "Essential Care",
    blurb: "Ideal for regular vehicle maintenance and refreshing.",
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
    blurb: "Designed for customers looking for enhanced appearance and protection.",
    features: [
      "Exterior Detailing",
      "Interior Detailing",
      "Paint Care",
      "Premium Protection Options",
    ],
    featured: true,
  },
  {
    name: "Complete Car Care",
    blurb: "A comprehensive solution for interior, exterior, protection and styling.",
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
          <h2 className="section-title">Choose the Right Package for You</h2>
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
