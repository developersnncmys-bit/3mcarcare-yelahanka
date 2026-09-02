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
    text: "Consistent workmanship and appropriate product selection — every time, every vehicle.",
  },
  {
    Icon: FaHandHoldingHeart,
    title: "Care",
    text: "Professional handling, transparent communication and respect for what you drive.",
  },
  {
    Icon: FaBullseye,
    title: "Precision",
    text: "Attention to the details that customers notice — from preparation to final finish.",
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
            At 3M Car Care Studio Bangalore, our promise is straightforward: treat every vehicle with professional attention and respect.
          </p>
          <p className="promise-body">We believe trust is built through consistent workmanship, appropriate product selection, transparent communication and attention to the details customers care about.</p>

          <p className="promise-body">Whether your priority is protection, appearance, comfort or personalisation, our goal is to help you make an informed choice for your vehicle.</p>
        </div>

        <ul className="promise-pillars">
          {pillars.map(({ Icon, title, text }, i) => (
            <li key={title} className="promise-pillar">
              <span className="promise-pillar-icon" aria-hidden>
                <Icon />
              </span>
              <h3 className="promise-pillar-title">{title}</h3>
              {/* <p className="promise-pillar-text">{text}</p> */}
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
