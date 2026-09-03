import { FaShieldAlt, FaLeaf, FaMagic } from "react-icons/fa";
import "./Philosophy.css";

const pillars = [
  {
    Icon: FaShieldAlt,
    title: "Protect",
    text: "Help safeguard important vehicle surfaces from everyday exposure with solutions such as paint protection film, 3M paint protection film, sun control film for car and 3M sun control film for car.",
  },
  {
    Icon: FaLeaf,
    title: "Preserve",
    text: "Maintain the condition and appearance of your vehicle through professional 3M car detailing, auto interior cleaning, 3M car care interior cleaning and 3M anti corrosion treatment. Our anti rust coating for cars solutions are designed for areas that need additional protection from challenging road and environmental conditions.",
  },
  {
    Icon: FaMagic,
    title: "Enhance",
    text: "Bring out more of your vehicle's finish and personality with 3M Graphene Shield Coating, graphene coating for cars, 3M ceramic coating and 3M ceramic coating for cars. For owners looking for a visual transformation, 3M car wraps and a professionally applied automotive wrap offer additional styling possibilities.",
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
            At 3M Car Care Studio Bangalore, we believe the right car care starts by understanding what needs to be protected, preserved or enhanced. Instead of treating every vehicle the same, we focus on its condition, usage and the result the owner wants to achieve.
          </p>
        </header>

        <ol className="philosophy-grid">
          {pillars.map(({ Icon, title, text }, i) => (
            <li key={title} className="philosophy-card">
              <span className="philosophy-num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="philosophy-icon" aria-hidden>
                <Icon />
              </span>
              <h3 className="philosophy-card-title">{title}</h3>
              <p className="philosophy-card-text">{text}</p>
            </li>
          ))}
        </ol>

        <p className="philosophy-tagline">
          Protect what matters. Preserve what you value.{" "}
          <span>Enhance what makes your car yours.</span>
        </p>
      </div>
    </section>
  );
}
