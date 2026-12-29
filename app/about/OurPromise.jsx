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
    text: "Only genuine 3M products — backed by 100+ years of science, applied by trained professionals.",
  },
  {
    Icon: FaHandHoldingHeart,
    title: "Care",
    text: "Your vehicle is treated with the same respect and attention regardless of its make or age.",
  },
  {
    Icon: FaBullseye,
    title: "Precision",
    text: "Every job follows a disciplined process — from surface preparation to final quality inspection.",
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
            Every 3M product we use has gone through decades of research and development. We combine that science with hands-on expertise to deliver consistent, reliable results on every vehicle.
          </p>
          <p className="promise-body">At 3M Car Care Studio Yelahanka, we focus on doing the job right — the right product, applied correctly, with clear communication and no shortcuts.</p>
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
