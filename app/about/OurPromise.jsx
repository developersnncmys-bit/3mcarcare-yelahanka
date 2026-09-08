import {
  FaHandshake,
  FaAward,
  FaHandHoldingHeart,
  FaBullseye,
} from "react-icons/fa";
import "./OurPromise.css";

const pillars = [
  {
    Icon: FaAward,
    title: "Quality",
    text: "Professional products and quality-focused workmanship.",
  },
  {
    Icon: FaHandHoldingHeart,
    title: "Care",
    text: "Careful handling of your vehicle throughout the service.",
  },
  {
    Icon: FaBullseye,
    title: "Precision",
    text: "Attention to detail from preparation to final inspection.",
  },
];

export default function OurPromise() {
  return (
    <section className="promise">
      <div className="promise-glow promise-glow-1" aria-hidden />
      <div className="promise-glow promise-glow-2" aria-hidden />

      <div className="promise-inner">
        <div className="promise-header">
          <p className="section-eyebrow eyebrow-red">
            <span className="eyebrow-line" /> OUR PROMISE{" "}
            <span className="eyebrow-line" />
          </p>

          <h2 className="promise-title">Your Car Matters to Us</h2>

          <p className="promise-body">
            We believe professional car care should be built around quality, care and precision.
          </p>
          <p className="promise-body">At Best 3M Car Care Studio in HSR Layout, we focus on suitable service recommendations, careful workmanship and transparent communication.</p>
        </div>

        <ul className="promise-pillars">
          {pillars.map(({ Icon, title, text }, i) => (
            <li key={title} className="promise-pillar">
              <span className="promise-pillar-icon" aria-hidden>
                <Icon />
              </span>
              <h3 className="promise-pillar-title">{title}</h3>
              <p className="promise-pillar-text">{text}</p>
            </li>
          ))}
        </ul>

        <div className="promise-signature" aria-hidden>
          <span className="promise-signature-line" />
          <span className="promise-signature-seal">
            <span>3M</span>
            <span className="promise-signature-mark">CAR CARE STUDIO</span>
          </span>
          <span className="promise-signature-line" />
        </div>
      </div>
    </section>
  );
}
