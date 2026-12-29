import { FaShieldAlt, FaLeaf, FaMagic } from "react-icons/fa";
import "./Philosophy.css";

const pillars = [
  {
    Icon: FaShieldAlt,
    tag: "Step 01",
    title: "Protect",
    text: "Protect your vehicle from everyday exposure and surface damage.",
    services: ["3M Paint Protection Film", "3M Sun Control Film"],
  },
  {
    Icon: FaLeaf,
    tag: "Step 02",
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
    tag: "Step 03",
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
      <div className="philosophy-bg" aria-hidden="true" />

      <div className="philosophy-inner">
        <header className="philosophy-head">
          <p className="philosophy-eyebrow">
            <span className="philosophy-eyebrow-bar" />
            OUR CAR CARE PHILOSOPHY
          </p>
          <h2 className="philosophy-title">
            Every detail has{" "}
            <span className="philosophy-title-accent">a purpose.</span>
          </h2>
          <p className="philosophy-lede">
            Our approach to car care is based on three simple goals —{" "}
            <strong>Protect</strong>, <strong>Preserve</strong> and{" "}
            <strong>Enhance</strong>.
          </p>
        </header>

        <ol className="philosophy-grid">
          {pillars.map(({ Icon, tag, title, text, services }) => (
            <li key={title} className="philosophy-card">
              <div className="philosophy-card-top">
                <span className="philosophy-card-tag">{tag}</span>
                <span className="philosophy-card-icon" aria-hidden>
                  <Icon />
                </span>
              </div>

              <h3 className="philosophy-card-title">{title}</h3>
              <p className="philosophy-card-text">{text}</p>

              <div className="philosophy-services">
                <p className="philosophy-services-label">
                  <span className="philosophy-services-bar" />
                  Services included
                </p>
                <ul className="philosophy-services-list">
                  {services.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="philosophy-outro">
          <p className="philosophy-footnote">
            At 3M Car Care Studio Yelahanka, every recommendation is based on 3M's science, your vehicle's actual needs and your expectations — not a one-size-fits-all package.
          </p>
          <p className="philosophy-tagline">
            Protect what you've invested. Preserve what you value.{" "}
            <span>Enhance what makes your car yours.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
