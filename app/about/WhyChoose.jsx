import { FaFlask, FaMapMarkerAlt, FaUserCheck, FaCar, FaShieldAlt, FaCommentDots } from "react-icons/fa";
import "./WhyChoose.css";

const reasons = [
  {
    Icon: FaFlask,
    title: "100+ Years of 3M Science",
    text: "Every product we use is backed by over a century of 3M research and innovation — not generic alternatives.",
  },
  {
    Icon: FaMapMarkerAlt,
    title: "75+ Studios Across India",
    text: "Part of 3M's nationwide network of authorised car care studios, bringing consistent standards wherever you are.",
  },
  {
    Icon: FaUserCheck,
    title: "Trained Professionals",
    text: "Our technicians are trained in 3M's certified application methods for every product and service we offer.",
  },
  {
    Icon: FaCar,
    title: "Every Car Brand Covered",
    text: "From hatchbacks to luxury SUVs — our services are suitable for every make and model on the road.",
  },
  {
    Icon: FaShieldAlt,
    title: "Genuine 3M Products Only",
    text: "We use only certified 3M products — no substitutes, no shortcuts. Your vehicle deserves the real thing.",
  },
  {
    Icon: FaCommentDots,
    title: "Transparent at Every Step",
    text: "We explain the process, the products and the aftercare clearly before we begin — no surprises at handover.",
  },
];

export default function WhyChoose() {
  return (
    <section className="wc-section">
      <div className="wc-inner">
        <header className="wc-head">
          <p className="wc-eyebrow">
            <span className="eyebrow-line" /> WHY CHOOSE US{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="wc-title">Why Choose 3M Car Care Studio?</h2>
          <p className="wc-lede">
            A science-backed approach, genuine products and trained professionals
            — built on 3M's global legacy, delivered locally in Yelahanka.
          </p>
        </header>

        <ul className="wc-grid">
          {reasons.map(({ Icon, title, text }) => (
            <li key={title} className="wc-card">
              <div className="wc-card-icon">
                <Icon />
              </div>
              <div className="wc-card-body">
                <h3 className="wc-card-title">{title}</h3>
                <p className="wc-card-text">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
