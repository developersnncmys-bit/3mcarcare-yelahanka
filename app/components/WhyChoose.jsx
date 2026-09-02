import Image from "next/image";
import {
  FaTools,
  FaCarSide,
  FaSearchPlus,
  FaCouch,
  FaClock,
} from "react-icons/fa";
import "./WhyChoose.css";

const reasons = [
  {
    Icon: FaTools,
    title: "Professional Application",
    text: "Our team follows a systematic approach to preparation and application to achieve a clean and professional finish.",
  },
  {
    Icon: FaCarSide,
    title: "Complete Car Care",
    text: "From 3M paint protection film and coatings to detailing, mats, wraps and sun films — multiple vehicle care solutions in one place.",
  },
  {
    Icon: FaSearchPlus,
    title: "Attention to Detail",
    text: "Every vehicle receives focused attention based on its surfaces, condition and the service selected.",
  },
  {
    Icon: FaCouch,
    title: "Interior & Exterior Solutions",
    text: "Refresh the cabin with auto interior cleaning while protecting and enhancing exterior surfaces with professional treatments.",
  },
  {
    Icon: FaClock,
    title: "On-Time Delivery",
    text: "We value your time. Our efficient service process ensures your vehicle is ready within the committed delivery timeline.",
  },
];

export default function WhyChoose() {
  return (
    <section className="why">
      <div className="why-bg">
        <Image
          src="/images/hero-banner.png"
          alt=""
          fill
          sizes="100vw"
          className="why-bg-img"
        />
        <div className="why-overlay" />
      </div>

      <div className="why-inner">
        <header className="why-head">
          <p className="section-eyebrow eyebrow-red">
            <span className="eyebrow-line" /> WHY CHOOSE US
          </p>
          <h2 className="why-title">
            Why Choose Our{" "}
            <span className="why-title-red">3M Car Care Studio</span>?
          </h2>
          <p className="why-lede">
            Premium Car Care Solutions professional protection, detailing,
            interior care and vehicle styling for every requirement.
          </p>
        </header>

        <ul className="why-grid">
          {reasons.map(({ Icon, title, text }) => (
            <li key={title} className="why-item">
              <span className="why-icon" aria-hidden>
                <Icon />
              </span>
              <div>
                <h3 className="why-item-title">{title}</h3>
                <p className="why-item-text">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
