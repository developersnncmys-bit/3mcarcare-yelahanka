import { FaShieldAlt, FaLeaf, FaMagic } from "react-icons/fa";
import "./Philosophy.css";

const pillars = [
  {
    Icon: FaShieldAlt,
    title: "Protect",
    text: "Protect your vehicle from everyday exposure and surface damage.",
    services: ["3M Paint Protection Film", "3M Sun Control Film"],
  },
  {
    Icon: FaLeaf,
    title: "Preserve",
    text: "Maintain the condition, cleanliness and comfort of your vehicle.",
    services: [
      "3M Car Detailing",
      "3M Car Interior Cleaning",
      "3M Rodent Repellent Treatment",
      "3M Anti-Corrosion Treatment",
    ],
  },
  {
    Icon: FaMagic,
    title: "Enhance",
    text: "Improve your vehicle's finish and personalise its appearance.",
    services: [
      "3M Graphene Coating",
      "3M Ceramic Coating",
      "3M Car Wraps",
      "3M Car Mats",
    ],
  },
];

export default function Philosophy() {
  return (
    <section className="philosophy">
      <div className="philosophy-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> OUR CAR CARE PHILOSOPHY{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">Every Detail Has a Purpose</h2>
          <p className="philosophy-lede">
            Our approach to car care is based on three simple goals: Protect, Preserve and Enhance.
          </p>
        </header>

        <ol className="philosophy-grid">
          {pillars.map(({ Icon, title, text, services }, i) => (
            <li key={title} className="philosophy-card">
              <span className="philosophy-num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="philosophy-icon" aria-hidden>
                <Icon />
              </span>
              <h3 className="philosophy-card-title">{title}</h3>
              <p className="philosophy-card-text">{text}</p>

              <div className="philosophy-services">
                <p className="philosophy-services-label">Services include:</p>
                <ul className="philosophy-services-list">
                  {services.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <p className="philosophy-footnote">
          At Best 3M Car Care Studio in HSR Layout, every recommendation is based on what your vehicle actually needs.
        </p>

        <p className="philosophy-tagline">
          Protect what matters. Preserve what you value.{" "}
          <span>Enhance what makes your car yours.</span>
        </p>
      </div>
    </section>
  );
}
